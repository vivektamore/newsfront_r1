#!/usr/bin/env bash
set -euo pipefail

# ============================================================
# NewsFront — DigitalOcean Ubuntu 24.04 Droplet Bootstrap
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

echo "==> 4. Starting local MongoDB container (bound to 127.0.0.1:27017)..."
systemctl enable --now docker
docker compose up -d mongo

echo "==> 5. Creating production .env if missing..."
if [[ ! -f ".env" ]]; then
  AUTH_SECRET_GEN=$(openssl rand -hex 32)
  CRON_SECRET_GEN=$(openssl rand -hex 32)
  ADMIN_PASS_GEN=$(openssl rand -base64 18)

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
MONGODB_URI="mongodb://127.0.0.1:27017/newsfront"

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
  echo "Generated initial Admin credentials in $APP_DIR/.env:"
  echo "  ADMIN_EMAIL:    ${ADMIN_EMAIL_ARG}"
  echo "  ADMIN_PASSWORD: ${ADMIN_PASS_GEN}"
  echo "Change ADMIN_PASSWORD and add your AI API keys in $APP_DIR/.env"
  echo "------------------------------------------------------------"
fi

echo "==> 6. Installing dependencies & building Next.js production bundle..."
npm ci
npm run build

echo "==> 7. Starting NewsFront web + worker processes with PM2..."
pm2 start ecosystem.config.cjs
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
