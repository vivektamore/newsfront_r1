# NewsFront — Production Deployment Guide (DigitalOcean Droplet + Custom Domain)

## Prerequisites
- Ubuntu 24.04 LTS DigitalOcean Droplet (2 GB RAM recommended)
- Purchased domain with DNS **A records** (`@` and `www`) pointing to your Droplet's public IPv4 address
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
1. **UFW Firewall** (`OpenSSH`, `Nginx Full` ports 80/443 — keeps port 3000 and MongoDB 27017 private on `127.0.0.1`)
2. **MongoDB 7** via Docker (`127.0.0.1:27017/newsfront` with persistent `mongo_data` volume)
3. **Production `.env`** with cryptographically random `AUTH_SECRET`, `CRON_SECRET`, and initial `ADMIN_PASSWORD`
4. **PM2 Daemons** via [`ecosystem.config.cjs`](../ecosystem.config.cjs) (`newsfront-web` + `newsfront-worker` auto-restarting on reboot)
5. **Nginx Reverse Proxy & Let's Encrypt SSL** (`deploy/nginx/newsfront.conf` + `certbot --nginx`)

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
- `MONGODB_URI="mongodb://127.0.0.1:27017/newsfront"`
- At least one LLM key (`OPENAI_API_KEY`, `GEMINI_API_KEY`, or `ANTHROPIC_API_KEY`) for AI Auto-Blog generation

### 2. Start MongoDB
```bash
docker compose up -d mongo
```

### 3. Build & Launch with PM2
```bash
npm ci
npm run build
pm2 start ecosystem.config.cjs
pm2 save
```

### 4. Configure Nginx & SSL
```bash
sudo sed "s/YOUR_DOMAIN/yourdomain.com/g" deploy/nginx/newsfront.conf > /etc/nginx/sites-available/newsfront
sudo ln -sf /etc/nginx/sites-available/newsfront /etc/nginx/sites-enabled/newsfront
sudo nginx -t && sudo systemctl reload nginx
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

---

## Configuring the AI Auto-Blog Writer
1. Add `OPENAI_API_KEY`, `GEMINI_API_KEY`, or `ANTHROPIC_API_KEY` to `/var/www/newsfront/.env` and restart PM2:
   ```bash
   pm2 restart all
   ```
2. Sign in at `https://yourdomain.com/admin/login`.
3. Open **AI Intelligence Center** (`/admin/ai`) to enable **Autonomous Auto-Blog Pipeline**, select your provider & cadence (4h / 6h / 12h / 24h), edit the topic seed queue, and toggle Draft vs. Auto-Publish.
4. `newsfront-worker` (PM2) automatically runs every 30 seconds to publish scheduled queue items and trigger Auto-Blog cycles when due. You can also trigger it externally via cron:
   ```bash
   curl -H "Authorization: Bearer $CRON_SECRET" https://yourdomain.com/api/worker/run
   ```
