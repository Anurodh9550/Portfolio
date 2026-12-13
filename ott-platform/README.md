# StreamVault OTT Platform

Production-ready OTT streaming platform similar to Netflix, Prime Video, and JioHotstar.

## Architecture

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Next.js 15 │     │ React Native│     │ Admin Panel │
│   Frontend  │     │    Mobile   │     │  Dashboard  │
└──────┬──────┘     └──────┬──────┘     └──────┬──────┘
       │                   │                   │
       └───────────────────┼───────────────────┘
                           │ REST API (JWT)
                    ┌──────▼──────┐
                    │   Django    │
                    │     DRF     │
                    └──────┬──────┘
           ┌───────────────┼───────────────┐
           │               │               │
    ┌──────▼──────┐ ┌──────▼──────┐ ┌──────▼──────┐
    │ PostgreSQL  │ │   AWS S3    │ │  Razorpay   │
    └─────────────┘ └──────┬──────┘ └─────────────┘
                           │
                    ┌──────▼──────┐
                    │ CloudFront  │
                    │ HLS Stream  │
                    └─────────────┘
```

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 15, TypeScript, Tailwind CSS, Redux Toolkit, React Query |
| Mobile | React Native Expo |
| Backend | Django 5, Django REST Framework, JWT |
| Database | PostgreSQL |
| Storage | AWS S3 |
| CDN | AWS CloudFront |
| Transcoding | AWS MediaConvert |
| Payments | Razorpay Subscriptions |

## User Roles

| Role | Access |
|------|--------|
| Guest | Browse catalog, watch trailers |
| Registered | Watchlist, history, profile |
| Subscriber | Full streaming, downloads |
| Admin | CMS, analytics, user management |

## Quick Start

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
npm run dev
```

### Mobile

```bash
cd mobile
npm install
npx expo start
```

## API Endpoints

| Endpoint | Description |
|----------|-------------|
| `/api/auth/` | Registration, login, OTP, JWT refresh |
| `/api/users/` | Profile management |
| `/api/movies/` | Movie catalog |
| `/api/series/` | Series, seasons, episodes |
| `/api/watchlist/` | User watchlist |
| `/api/history/` | Watch history & continue watching |
| `/api/reviews/` | Ratings and reviews |
| `/api/subscriptions/` | Plans & subscription management |
| `/api/payments/` | Razorpay payments & invoices |
| `/api/admin/` | Admin dashboard & CMS |

## Documentation

- [Use Cases & Requirements](./docs/USE_CASES.md) — PDF-ready specification
- [Database Schema](./docs/DATABASE_SCHEMA.md)
- [Deployment Guide](./docs/DEPLOYMENT.md)
- [API Reference](./docs/API_REFERENCE.md)

## License

Proprietary — All rights reserved.
