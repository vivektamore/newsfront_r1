#!/usr/bin/env bash
set -euo pipefail

# ============================================================
# NewsFront — DigitalOcean Ubuntu 24.04 Droplet Bootstrap (MySQL)
# Usage: sudo bash deploy/setup-droplet.sh yourdomain.com admin@yourdomain.com
# ============================================================

DOMAIN="${1:-}"
ADMIN_EMAIL_ARG="${2:-}"
APP_DIR="/var/www/newsfront"

if [[ -z "$DOMAIN" || -z "$ADMIN_EMAIL_ARG" ]]; then
  echo "Usage: sudo bash deploy/setup-droplet.sh <your-domain.com> <admin-email>"
  exit 1
fi

echo "==> 0. Ensuring 2GB swap exists (critical for 512MB/1GB Droplets during Next.js build)..."
if [[ ! -f /swapfile ]] && [[ $(free -m | awk '/^Mem:/{print $2}') -lt 1500 ]]; then
  fallocate -l 2G /swapfile || dd if=/dev/zero of=/swapfile bs=1M count=2048
  chmod 600 /swapfile
  mkswap /swapfile
  swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
fi

echo "==> 1. Updating system packages & configuring firewall (UFW)..."
apt-get update -y
apt-get install -y curl git nginx certbot python3-certbot-nginx ufw openssl docker.io
apt-get install -y docker-compose-v2 || apt-get install -y docker-compose-plugin || apt-get install -y docker-compose

ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw --force enable

echo "==> 2. Installing Node.js 20 LTS & PM2..."
if ! command -v node >/dev/null 2>&1; then
  curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
  apt-get install -y nodejs
fi
npm install -g pm2

echo "==> 3. Preparing application directory at $APP_DIR..."
mkdir -p "$APP_DIR"
if [[ "$(pwd -P)" != "$APP_DIR" && -f "./package.json" ]]; then
  cp -a . "$APP_DIR"
fi
cd "$APP_DIR"

echo "==> 4. Creating/updating production .env with MySQL & Admin secrets..."
if [[ ! -f ".env" ]]; then
  AUTH_SECRET_GEN=$(openssl rand -hex 32)
  CRON_SECRET_GEN=$(openssl rand -hex 32)
  ADMIN_PASS_GEN=$(openssl rand -base64 18)
  MYSQL_PASS_GEN=$(openssl rand -hex 16)
  MYSQL_ROOT_GEN=$(openssl rand -hex 16)

  cat > .env <<EOF
NEXT_PUBLIC_SITE_URL="https://${DOMAIN}"
NEXT_PUBLIC_APP_URL="https://${DOMAIN}"
NODE_ENV="production"
PORT=3000

ADMIN_EMAIL="${ADMIN_EMAIL_ARG}"
ADMIN_PASSWORD="${ADMIN_PASS_GEN}"
AUTH_SECRET="${AUTH_SECRET_GEN}"
COOKIE_SECURE="true"

CRON_SECRET="${CRON_SECRET_GEN}"

MYSQL_HOST="127.0.0.1"
MYSQL_PORT="3306"
MYSQL_DATABASE="newsfront"
MYSQL_USER="newsfront"
MYSQL_PASSWORD="${MYSQL_PASS_GEN}"
MYSQL_ROOT_PASSWORD="${MYSQL_ROOT_GEN}"

AUTO_BLOG_ENABLED="false"
OPENAI_API_KEY=""
OPENAI_MODEL="gpt-4o-mini"
GEMINI_API_KEY=""
GEMINI_MODEL="gemini-2.5-flash"
ANTHROPIC_API_KEY=""
ANTHROPIC_MODEL="claude-3-5-sonnet-latest"
EOF
  chmod 600 .env
  echo "------------------------------------------------------------"
  echo "Generated initial credentials in $APP_DIR/.env:"
  echo "  ADMIN_EMAIL:    ${ADMIN_EMAIL_ARG}"
  echo "  ADMIN_PASSWORD: ${ADMIN_PASS_GEN}"
  echo "  MYSQL_PASSWORD: ${MYSQL_PASS_GEN}"
  echo "------------------------------------------------------------"
elif ! grep -q "^MYSQL_HOST=" .env && ! grep -q "^MYSQL_URI=" .env; then
  MYSQL_PASS_GEN=$(openssl rand -hex 16)
  MYSQL_ROOT_GEN=$(openssl rand -hex 16)
  cat >> .env <<EOF

MYSQL_HOST="127.0.0.1"
MYSQL_PORT="3306"
MYSQL_DATABASE="newsfront"
MYSQL_USER="newsfront"
MYSQL_PASSWORD="${MYSQL_PASS_GEN}"
MYSQL_ROOT_PASSWORD="${MYSQL_ROOT_GEN}"
EOF
  chmod 600 .env
  echo "Added MySQL configuration to existing $APP_DIR/.env."
fi

echo "==> 5. Starting MySQL 8 container (bound to 127.0.0.1:3306, tuned for low RAM)..."
systemctl enable --now docker
docker rm -f newsfront-mongo >/dev/null 2>&1 || true
docker compose up -d mysql

echo "==> Waiting for MySQL to accept connections..."
for i in {1..30}; do
  if docker compose exec -T mysql mysqladmin ping -h 127.0.0.1 --silent >/dev/null 2>&1; then
    break
  fi
  sleep 2
done

echo "==> 6. Installing dependencies & building Next.js production bundle..."
npm ci
export NODE_OPTIONS="--max-old-space-size=1024"
export NODE_OPTIONS="--max-old-space-size=1024"
npm run build
unset NODE_OPTIONS
unset NODE_OPTIONS

echo "==> 7. Starting NewsFront web + worker processes with PM2..."
pm2 restart ecosystem.config.cjs --update-env || pm2 start ecosystem.config.cjs
pm2 save
pm2 startup systemd -u root --hp /root | tail -n 1 | bash || true

echo "==> 8. Configuring Nginx for ${DOMAIN}..."
sed "s/YOUR_DOMAIN/${DOMAIN}/g" deploy/nginx/newsfront.conf > /etc/nginx/sites-available/newsfront
ln -sf /etc/nginx/sites-available/newsfront /etc/nginx/sites-enabled/newsfront
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx

echo "==> 9. Provisioning Let's Encrypt SSL certificate (requires DNS A record pointing here)..."
certbot --nginx -d "${DOMAIN}" -d "www.${DOMAIN}" --non-interactive --agree-tos -m "${ADMIN_EMAIL_ARG}" --redirect || \
  echo "Certbot skipped/failed (ensure DNS A records point to this Droplet IP, then run: sudo certbot --nginx -d ${DOMAIN} -d www.${DOMAIN})"

echo "==> Deployment Complete! Visit https://${DOMAIN}/admin/login"
