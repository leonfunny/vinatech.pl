# Deployment Guide

## Option 1: Deploy to Vercel (Recommended - Easiest)

### Prerequisites
- GitHub account
- Vercel account (free tier available)

### Steps

1. **Push code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit: Bottu.ai website"
git branch -M main
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

2. **Deploy to Vercel**
   - Go to https://vercel.com
   - Click "New Project"
   - Import your GitHub repository
   - Configure:
     - Framework Preset: Next.js
     - Root Directory: `./`
     - Build Command: `npm run build`
     - Output Directory: `.next`

3. **Environment Variables**
   - In Vercel dashboard, go to Settings → Environment Variables
   - Add all variables from `.env.example`:
     - `NEXT_PUBLIC_SITE_URL`
     - `EMAIL_HOST`, `EMAIL_PORT`, `EMAIL_USER`, `EMAIL_PASS`, `EMAIL_TO`
     - `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`
     - `NEXT_PUBLIC_GA_ID`

4. **Custom Domain** (Optional)
   - Go to Settings → Domains
   - Add your custom domain (e.g., bottu.ai)
   - Follow DNS configuration instructions

5. **Deploy**
   - Click "Deploy"
   - Vercel will automatically build and deploy
   - Future commits to `main` branch will auto-deploy

---

## Option 2: Deploy to VPS / Dedicated Server

### Prerequisites
- VPS with Ubuntu/Debian
- Node.js 18+ installed
- nginx installed
- PM2 installed globally (`npm install -g pm2`)

### Steps

1. **Upload code to server**
```bash
# On your VPS
cd /var/www
git clone YOUR_GITHUB_REPO_URL bottu-website
cd bottu-website
```

2. **Install dependencies**
```bash
npm install
```

3. **Create `.env.local` file**
```bash
cp .env.example .env.local
nano .env.local
# Add your environment variables
```

4. **Build the project**
```bash
npm run build
```

5. **Start with PM2**
```bash
pm2 start npm --name "bottu-website" -- start
pm2 save
pm2 startup
```

6. **Configure nginx**
```nginx
# /etc/nginx/sites-available/bottu.ai

server {
    listen 80;
    server_name bottu.ai www.bottu.ai;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

7. **Enable site & reload nginx**
```bash
sudo ln -s /etc/nginx/sites-available/bottu.ai /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

8. **Setup SSL with Let's Encrypt**
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d bottu.ai -d www.bottu.ai
```

---

## Option 3: Deploy to Current Server (vinatech.pl)

### Steps

1. **Navigate to project directory**
```bash
cd /home/royalfas/domains/vinatech.pl/public_html/bottu-website
```

2. **Create environment file**
```bash
cp .env.example .env.local
# Edit .env.local with your configuration
```

3. **Build project**
```bash
npm run build
```

4. **Start application**
```bash
# Option A: With PM2
pm2 start npm --name "bottu-website" -- start
pm2 save

# Option B: With nohup
nohup npm start > output.log 2>&1 &
```

5. **Configure subdomain**
   - In cPanel, create subdomain: `bottu.vinatech.pl`
   - Point it to the Next.js app (port 3000)
   - Or use nginx reverse proxy

---

## Post-Deployment Checklist

- [ ] Verify all pages load correctly
- [ ] Test language switcher (all 6 languages)
- [ ] Test contact form submission
- [ ] Check Telegram notifications working
- [ ] Check email notifications working
- [ ] Verify Google Analytics tracking
- [ ] Test responsive design on mobile
- [ ] Check SSL certificate
- [ ] Submit sitemap to Google Search Console
- [ ] Monitor error logs

---

## Monitoring & Maintenance

### Check Application Status
```bash
pm2 status
pm2 logs bottu-website
```

### Update Application
```bash
git pull origin main
npm install
npm run build
pm2 restart bottu-website
```

### View Logs
```bash
# PM2 logs
pm2 logs bottu-website

# nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

---

## Troubleshooting

### Build fails on server
- Check Node.js version: `node --version` (should be 18+)
- Clear cache: `rm -rf .next node_modules && npm install`
- Check disk space: `df -h`

### Application won't start
- Check port 3000 is available: `lsof -i :3000`
- Check environment variables are set
- Check logs: `pm2 logs bottu-website`

### Contact form not working
- Verify environment variables in `.env.local`
- Check API route logs
- Test Telegram bot token: `curl https://api.telegram.org/bot<YOUR_TOKEN>/getMe`

---

## Support

For deployment issues, contact:
- Email: dev@bottu.ai
- Telegram: @bottu_ai
