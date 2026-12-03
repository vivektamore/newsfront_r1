# NewsFront — Production Deployment Guide (DigitalOcean Droplet + MySQL + Custom Domain)

## Prerequisites
- Ubuntu 24.04 LTS DigitalOcean Droplet (512 MB+ with automatic 2 GB swap, or 1–2 GB RAM)
- Purchased domain with DNS **A / CNAME records** (`@` and `www`) pointing to your Droplet's public IPv4 address
- Node.js >= 20.0.0 and npm >= 10.0.0

---

## Option A: One-Command Droplet Setup (`deploy/setup-droplet.sh`)
SSH into your DigitalOcean Droplet as `root`:

```bash
git clone https://github.com/vivektamore/newsfront_r1.git /var/www/newsfront
cd /var/www/newsfront
sudo bash deploy/setup-droplet.sh yourdomain.com admin@yourdomain.com
```

This script automatically installs and configures:
1. **2 GB Swapfile** (prevents out-of-memory kills on 512 MB / 1 GB Droplets)
2. **UFW Firewall** (`OpenSSH`, `Nginx Full` ports 80/443 — keeps port 3000 and MySQL 3306 private on `127.0.0.1`)
3. **Production `.env`** with cryptographically random `AUTH_SECRET`, `CRON_SECRET`, `MYSQL_PASSWORD`, and initial `ADMIN_PASSWORD`
4. **MySQL 8.0** via Docker (`127.0.0.1:3306/newsfront` tuned for low memory with persistent `mysql_data` volume)
5. **PM2 Daemons** via [`ecosystem.config.cjs`](../ecosystem.config.cjs) (`newsfront-web` + `newsfront-worker` auto-restarting on reboot)
6. **Nginx Reverse Proxy & Let's Encrypt SSL** (`deploy/nginx/newsfront.conf` + `certbot --nginx`)

---

## Option B: Manual Step-by-Step Setup

### 1. Environment Variables (`.env`)
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```
Key required variables:
- `NEXT_PUBLIC_SITE_URL="https://yourdomain.com"`
- `ADMIN_EMAIL` and `ADMIN_PASSWORD` (protects `/admin/*` and all mutating APIs)
- `AUTH_SECRET` (`openssl rand -hex 32`)
- `COOKIE_SECURE="true"` (after enabling HTTPS)
- `CRON_SECRET` (`openssl rand -hex 32`)
- `MYSQL_HOST="127.0.0.1"`, `MYSQL_PORT="3306"`, `MYSQL_DATABASE="newsfront"`, `MYSQL_USER="newsfront"`, `MYSQL_PASSWORD="..."` (or `MYSQL_URI` for DigitalOcean Managed MySQL)
- At least one LLM key (`OPENAI_API_KEY`, `GEMINI_API_KEY`, or `ANTHROPIC_API_KEY`) for AI Auto-Blog generation

### 2. Start MySQL
```bash
docker compose up -d mysql
```

### 3. Build & Launch with PM2
```bash
npm ci
NODE_OPTIONS="--max-old-space-size=768" npm run build
pm2 start ecosystem.config.cjs
pm2 save
```

### 4. Configure Nginx & SSL
```bash
sudo sed "s/YOUR_DOMAIN/yourdomain.com/g" deploy/nginx/newsfront.conf > /etc/nginx/sites-available/newsfront
sudo ln -sf /etc/nginx/sites-available/newsfront /etc/nginx/sites-enabled/newsfront
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```
