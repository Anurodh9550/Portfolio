# StreamVault — Deployment Guide

## Prerequisites

- Python 3.11+
- Node.js 20+
- PostgreSQL 15+
- Redis (for Celery/rate limiting)
- AWS Account (S3, CloudFront, MediaConvert)
- Razorpay Account

---

## 1. Database Setup

```sql
CREATE DATABASE streamvault;
CREATE USER streamvault_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE streamvault TO streamvault_user;
```

---

## 2. Backend Deployment

### Local Development

```bash
cd backend
python -m venv venv
venv\Scripts\activate          # Windows
pip install -r requirements.txt
copy .env.example .env         # Configure all variables
python manage.py migrate
python manage.py seed_plans
python manage.py createsuperuser
python manage.py runserver
```

### Production (Gunicorn + Nginx)

```bash
pip install gunicorn
gunicorn config.wsgi:application --bind 0.0.0.0:8000 --workers 4
```

**Nginx config snippet:**

```nginx
server {
    listen 80;
    server_name api.streamvault.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /static/ {
        alias /var/www/streamvault/staticfiles/;
    }
}
```

### Environment Variables (Production)

```env
DEBUG=False
SECRET_KEY=<generate-50-char-secret>
ALLOWED_HOSTS=api.streamvault.com
DB_HOST=<rds-endpoint>
AWS_ACCESS_KEY_ID=<key>
AWS_SECRET_ACCESS_KEY=<secret>
AWS_CLOUDFRONT_DOMAIN=d1234.cloudfront.net
RAZORPAY_KEY_ID=rzp_live_xxx
RAZORPAY_KEY_SECRET=xxx
RAZORPAY_WEBHOOK_SECRET=xxx
```

---

## 3. Frontend Deployment (Vercel)

```bash
cd frontend
npm install
npm run build
```

**Vercel Environment:**
- `NEXT_PUBLIC_API_URL=https://api.streamvault.com/api`
- `NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxx`

Or deploy with Docker:

```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 4. AWS Setup

### S3 Bucket Structure

```
streamvault-media/
├── posters/
├── thumbnails/
├── trailers/
├── videos/
│   └── {content-id}/
│       ├── source.mp4
│       └── hls/
│           ├── master.m3u8
│           ├── 360p/
│           ├── 480p/
│           ├── 720p/
│           └── 1080p/
```

### CloudFront

1. Create distribution pointing to S3 bucket
2. Enable signed URLs with key pair
3. Set CORS headers for HLS playback
4. Configure cache behavior for `.m3u8` and `.ts` files

### MediaConvert

1. Create IAM role with S3 read/write permissions
2. Configure job template for HLS output (360p–1080p)
3. Set webhook/Lambda to update Django when job completes

---

## 5. Razorpay Setup

1. Create subscription plans in Razorpay Dashboard
2. Map plan IDs to `subscription_plans.razorpay_plan_id`
3. Configure webhook URL: `https://api.streamvault.com/api/payments/webhook/`
4. Enable events: `payment.captured`, `subscription.charged`

---

## 6. Mobile (Expo EAS)

```bash
cd mobile
npm install
eas build --platform android
eas build --platform ios
eas submit
```

---

## 7. SSL & Security Checklist

- [ ] HTTPS on all endpoints
- [ ] JWT secret rotation policy
- [ ] CloudFront signed URLs enabled
- [ ] CORS restricted to production domains
- [ ] Rate limiting enabled (100/min anon, 500/min auth)
- [ ] Razorpay webhook signature verification
- [ ] Database backups (daily)
- [ ] S3 bucket private (CloudFront OAC)

---

## 8. Monitoring

- **Sentry** — Error tracking (Django + Next.js)
- **CloudWatch** — AWS metrics
- **PostgreSQL** — pg_stat_statements for slow queries
- **Uptime** — Health check at `/api/movies/home/`

---

## 9. CI/CD (GitHub Actions)

```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: pip install -r backend/requirements.txt
      - run: python backend/manage.py check
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: cd frontend && npm ci && npm run build
```

---

*StreamVault Deployment Guide v1.0*
