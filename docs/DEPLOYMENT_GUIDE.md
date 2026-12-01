# NewsFront — Production Deployment Guide

## Prerequisites
- Node.js >= 20.0.0
- npm >= 10.0.0

## Build & Run
```bash
# 1. Install production dependencies
npm install

# 2. Build Next.js production bundle
npm run build

# 3. Start Next.js HTTP server
npm run start -p 3000

# 4. In a separate process manager (PM2 / systemd), start the publishing worker
npm run worker
```

## PM2 Ecosystem Configuration (`ecosystem.config.js`)
```javascript
module.exports = {
  apps: [
    {
      name: 'newsfront-web',
      script: 'npm',
      args: 'start',
      env: { PORT: 3000, NODE_ENV: 'production' },
    },
    {
      name: 'newsfront-worker',
      script: 'npm',
      args: 'run worker',
      env: { NODE_ENV: 'production' },
    },
  ],
};
```
