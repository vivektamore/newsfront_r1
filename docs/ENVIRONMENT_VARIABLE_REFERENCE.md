# NewsFront — Environment Variable Reference

```bash
# Core Domain Settings
NEXT_PUBLIC_SITE_URL="https://yourdomain.com"
NEXT_PUBLIC_APP_URL="https://yourdomain.com"
NODE_ENV="production"
PORT=3000

# Admin CMS Authentication & Security (Required in Production)
ADMIN_EMAIL="admin@yourdomain.com"
ADMIN_PASSWORD="strong-random-password"
AUTH_SECRET="64-char-hex-hmac-secret"
COOKIE_SECURE="true"

# Cron / Autonomous Worker Bearer Token
CRON_SECRET="64-char-hex-cron-secret"

# Database Configuration (MySQL + local JSON write-through cache)
MYSQL_HOST="127.0.0.1"
MYSQL_PORT="3306"
MYSQL_DATABASE="newsfront"
MYSQL_USER="newsfront"
MYSQL_PASSWORD="strong-mysql-password"
MYSQL_ROOT_PASSWORD="strong-mysql-root-password"
# Or single connection string:
# MYSQL_URI="mysql://user:pass@host:3306/newsfront"

# Google Analytics, AdSense & Search Console Verification (Optional — also configurable in Admin CMS)
NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"
NEXT_PUBLIC_ADSENSE_CLIENT_ID="ca-pub-XXXXXXXXXXXXXXXX"
NEXT_PUBLIC_ADSENSE_SLOT_ID="1234567890"
NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=""
NEXT_PUBLIC_BING_SITE_VERIFICATION=""

# AI Auto-Blog Provider Credentials
AUTO_BLOG_ENABLED="false"
OPENAI_API_KEY="sk-proj-..."
OPENAI_MODEL="gpt-4o-mini"
GEMINI_API_KEY="AIzaSy..."
GEMINI_MODEL="gemini-2.5-flash"
ANTHROPIC_API_KEY="sk-ant-..."
ANTHROPIC_MODEL="claude-3-5-sonnet-latest"
```
