<div style="page-break-after: always; text-align: center; padding-top: 200px;">

# STREAMVAULT

## OTT Streaming Platform

### Complete Technical Documentation

---

**Version:** 1.0  
**Date:** June 19, 2026  
**Status:** Production Ready  

**Tech Stack:** Next.js 15 | Django REST | PostgreSQL | AWS | Razorpay

---

*Netflix-style OTT Platform — Use Cases, Architecture, Database, APIs & Deployment*

</div>

---

# Table of Contents

1. Executive Summary
2. Actors & User Roles
3. System Architecture
4. Use Case Diagrams
5. Detailed Use Cases
6. Business Rules
7. Database Schema
8. API Reference
9. Project Folder Structure
10. AWS Integration
11. Razorpay Integration
12. Security Requirements
13. Deployment Guide
14. Non-Functional Requirements

<div style="page-break-after: always;"></div>

---

# 1. Executive Summary

**StreamVault** is a production-ready Over-The-Top (OTT) streaming platform similar to Netflix, Prime Video, and JioHotstar. It delivers movies and series with subscription-based monetization, HLS adaptive video streaming, and a modern Netflix-style user interface.

## Primary Goals

| Goal | Description |
|------|-------------|
| User Experience | Netflix-style UI with hero banner, content rows, search, and video player |
| Streaming | HLS adaptive bitrate (360p–1080p) via AWS CloudFront |
| Monetization | Three-tier subscriptions (Basic, Premium, Family) via Razorpay |
| Content Management | Full admin CMS for movies, series, seasons, episodes |
| Security | JWT auth, RBAC, signed streaming URLs, payment verification |
| Scalability | REST APIs, PostgreSQL, S3 storage, CDN delivery |

## Deliverables Included

1. Complete monorepo folder structure (backend, frontend, mobile)
2. PostgreSQL database schema with 15+ tables
3. Django models and REST APIs (10 API modules)
4. Next.js 15 frontend with Netflix-style UI
5. React Native Expo mobile scaffold
6. Admin dashboard with analytics
7. AWS S3, CloudFront, MediaConvert integration
8. Razorpay subscription & payment integration
9. Deployment guide for production
10. This PDF-ready documentation with use cases

<div style="page-break-after: always;"></div>

---

# 2. Actors & User Roles

## 2.1 System Actors

| Actor | Description | System Role |
|-------|-------------|-------------|
| Guest User | Unauthenticated website/app visitor | `guest` |
| Registered User | Signed-up user without active subscription | `registered` |
| Subscriber | User with active paid subscription | `subscriber` |
| Admin | Platform administrator / content manager | `admin` |
| Razorpay | External payment gateway | External |
| AWS Services | S3, CloudFront, MediaConvert | External |

## 2.2 Role Permissions Matrix

| Feature | Guest | Registered | Subscriber | Admin |
|---------|:-----:|:----------:|:----------:|:-----:|
| Browse catalog | Yes | Yes | Yes | Yes |
| Watch trailers | Yes | Yes | Yes | Yes |
| Search content | Yes | Yes | Yes | Yes |
| Create account | Yes | — | — | — |
| Manage profile | — | Yes | Yes | Yes |
| Watchlist / Favorites | — | Yes | Yes | Yes |
| Watch full content | — | — | Yes | Yes |
| Rate & review | — | Yes | Yes | Yes |
| Subscribe / Pay | — | Yes | Yes | — |
| Upload content | — | — | — | Yes |
| User management | — | — | — | Yes |
| Analytics dashboard | — | — | — | Yes |

<div style="page-break-after: always;"></div>

---

# 3. System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CLIENT APPLICATIONS                          │
├─────────────────┬─────────────────┬───────────────────────────┤
│  Web (Next.js)  │ Mobile (Expo)   │    Admin Dashboard          │
│  Port: 3000     │  iOS / Android  │    /admin                   │
└────────┬────────┴────────┬────────┴──────────────┬──────────────┘
         │                 │                       │
         └─────────────────┼───────────────────────┘
                           │  HTTPS / REST / JWT Bearer Token
                  ┌────────▼────────┐
                  │  Django REST API │
                  │  Rate Limiting   │
                  │  RBAC Middleware │
                  │  Port: 8000      │
                  └────────┬────────┘
         ┌─────────────────┼─────────────────┐
         │                 │                 │
  ┌──────▼──────┐   ┌──────▼──────┐   ┌──────▼──────┐
  │ PostgreSQL  │   │   AWS S3    │   │  Razorpay   │
  │  Database   │   │ CloudFront  │   │  Payments   │
  │             │   │ MediaConvert│   │             │
  └─────────────┘   └─────────────┘   └─────────────┘
```

## 3.1 Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend Web | Next.js 15, TypeScript, Tailwind CSS, Redux Toolkit, React Query |
| Mobile | React Native Expo |
| Backend | Django 5, Django REST Framework, SimpleJWT |
| Database | PostgreSQL 15 |
| File Storage | AWS S3 |
| Video CDN | AWS CloudFront (HLS .m3u8) |
| Video Transcoding | AWS MediaConvert (360p, 480p, 720p, 1080p) |
| Payments | Razorpay Subscriptions |
| Cache / Queue | Redis, Celery |

<div style="page-break-after: always;"></div>

---

# 4. Use Case Diagrams

## 4.1 Authentication Module

```
                    ┌─────────────────┐
                    │   Guest User    │
                    └────────┬────────┘
                             │
        ┌────────────────────┼────────────────────┐
        │                    │                    │
   UC-001              UC-002              UC-003
 Register           Email Login         Mobile OTP Login
        │                    │                    │
   UC-004              UC-005              UC-006
Forgot Password    Manage Profile      Refresh JWT
```

## 4.2 Content Consumption Module

```
  Guest User                          Subscriber
      │                                    │
      ├── UC-010 Browse Home               ├── UC-014 Watch Full Video (HLS)
      ├── UC-011 Search Content            ├── UC-015 Continue Watching
      ├── UC-012 View Details              ├── UC-016 Manage Watchlist
      └── UC-013 Watch Trailer             ├── UC-017 Rate & Review
                                           ├── UC-018 Select Video Quality
                                           ├── UC-019 Enable Subtitles
                                           └── UC-020 Auto Next Episode
```

## 4.3 Subscription Module

```
  Registered User ──► UC-030 View Plans
                    ──► UC-031 Subscribe (Razorpay)
                              │
                         Razorpay Gateway
                              │
                         UC-032 Webhook
                              │
  Subscriber      ◄─── Role upgraded to 'subscriber'
      │
      ├── UC-033 Manage Subscription
      ├── UC-034 Payment History
      ├── UC-035 Download Invoice
      └── UC-036 Cancel Auto-Renewal
```

## 4.4 Admin Module

```
  Admin User
      │
      ├── UC-040 Dashboard Analytics
      ├── UC-041 Upload Movie (→ AWS MediaConvert)
      ├── UC-042 Manage Seasons & Episodes
      ├── UC-043 Manage Categories & Languages
      ├── UC-044 View / Suspend / Activate Users
      └── UC-045 View Subscriptions & Revenue
```

<div style="page-break-after: always;"></div>

---

# 5. Detailed Use Cases

## UC-001: User Registration

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-001 |
| **Name** | User Registration |
| **Actor** | Guest User |
| **Precondition** | User is not logged in |
| **Postcondition** | Account created with role `registered`, JWT issued |
| **API** | `POST /api/auth/register/` |

**Main Flow:**
1. User opens Signup page
2. Enters email, password (min 8 chars), full name, optional phone
3. System validates input and checks email uniqueness
4. System creates User + Profile records
5. System sends welcome notification
6. System returns JWT access token (15 min) + refresh token (7 days)
7. User redirected to Home or Plans page

**Alternate Flows:**
- **A1:** Email exists → Error: "Account already exists" (400)
- **A2:** Weak password → Validation error (400)

---

## UC-002: Login with Email

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-002 |
| **Name** | Email Login |
| **Actor** | Guest User |
| **Precondition** | Registered account exists |
| **Postcondition** | User authenticated with valid JWT |
| **API** | `POST /api/auth/login/` |

**Main Flow:**
1. User enters email and password
2. System validates credentials
3. System issues access + refresh tokens
4. Frontend stores tokens in localStorage
5. User redirected to Home with personalized content

**Alternate Flows:**
- **A1:** Invalid credentials → 401 Unauthorized
- **A2:** Account suspended → 403 Forbidden

---

## UC-003: Login with Mobile OTP

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-003 |
| **Name** | Mobile OTP Login |
| **Actor** | Guest User |
| **Precondition** | Valid mobile number |
| **Postcondition** | User authenticated via OTP |
| **API** | `POST /api/auth/otp/send/` → `POST /api/auth/otp/verify/` |

**Main Flow:**
1. User enters 10-digit mobile number
2. System generates 6-digit OTP (valid 5 minutes)
3. System sends OTP via SMS gateway
4. User enters OTP within 5 minutes
5. System verifies OTP (max 3 attempts)
6. System creates account if new user, issues JWT tokens

---

## UC-010: Browse Home Page

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-010 |
| **Name** | Browse Home Page |
| **Actor** | All Users (Guest, Registered, Subscriber) |
| **API** | `GET /api/movies/home/` |

**Main Flow:**
1. User opens Home page (`/`)
2. System displays Hero Banner (featured movie)
3. System loads content rows:
   - Trending Now (by view count)
   - Latest Releases (by date)
   - Popular Series
   - Categories
4. Subscriber additionally sees "Continue Watching" row
5. User clicks card → navigates to Movie/Series details

---

## UC-014: Watch Full Video (HLS Streaming)

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-014 |
| **Name** | Watch Full Video |
| **Actor** | Subscriber |
| **Precondition** | Active subscription, content published |
| **Postcondition** | Playback recorded in watch history |
| **API** | `GET /api/movies/{slug}/stream/` |

**Main Flow:**
1. Subscriber clicks "Watch Now" on content details
2. System verifies subscription status (role = subscriber)
3. System generates signed CloudFront URL (expires 4 hours)
4. Frontend loads HLS.js player with `.m3u8` manifest
5. Player auto-selects bitrate: 360p / 480p / 720p / 1080p
6. System saves playback position every 30 seconds
7. On 90% completion, marks as watched

**Streaming Features Supported:**
- Adaptive bitrate streaming (HLS)
- Resume playback from saved position
- Skip intro (configurable intro markers)
- Auto next episode (series)
- Playback speed control (0.5x – 2x)
- Picture-in-Picture mode
- Fullscreen support
- Multi-language audio & subtitle tracks

**Alternate Flows:**
- **A1:** No subscription → Redirect to `/plans`
- **A2:** Expired subscription → Show renewal prompt
- **A3:** Resume → Load saved position from watch history

---

## UC-031: Subscribe to Plan

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-031 |
| **Name** | Subscribe to Plan |
| **Actor** | Registered User |
| **Precondition** | User logged in, no active subscription |
| **Postcondition** | Subscription active, role = subscriber |
| **API** | `POST /api/subscriptions/create/` → Razorpay → `POST /api/subscriptions/verify/` |

### Subscription Plans

| Plan | Price (INR/month) | Screens | Max Quality | Key Features |
|------|-------------------|---------|-------------|--------------|
| **Basic** | ₹149 | 1 | 720p | Mobile & Web streaming |
| **Premium** | ₹299 | 2 | 1080p | All devices, HDR support |
| **Family** | ₹499 | 4 | 1080p | 4 profiles, parental controls |

**Main Flow:**
1. User views Plans page (`/plans`)
2. User selects plan (Basic / Premium / Family)
3.1. Backend creates Razorpay order
4. Razorpay checkout modal opens in browser
5. User completes UPI / Card / Netbanking payment
6. Razorpay sends webhook to backend
7. Backend verifies payment signature (HMAC SHA256)
8. Backend activates subscription (30-day expiry)
9. User role updated from `registered` → `subscriber`
10. User redirected to Payment Success page

**Alternate Flows:**
- **A1:** Payment failed → Payment Failed page with retry
- **A2:** Invalid webhook signature → Logged, manual reconciliation

---

## UC-040: Admin Dashboard Analytics

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-040 |
| **Name** | View Dashboard Analytics |
| **Actor** | Admin |
| **API** | `GET /api/admin/dashboard/` |

**Metrics Displayed:**

| Metric | Description |
|--------|-------------|
| Total Users | All registered accounts |
| Active Subscriptions | Currently active paid subs |
| Total Revenue | All-time successful payments (INR) |
| Monthly Revenue | Current month payments |
| New Signups Today | Users registered today |
| Most Watched | Top 10 content by view count |
| Daily Signups Chart | 7-day signup trend |
| Total Movies / Series | Content catalog size |

---

## UC-041: Upload Movie (Admin)

| Attribute | Value |
|-----------|-------|
| **Use Case ID** | UC-041 |
| **Name** | Upload Movie |
| **Actor** | Admin |
| **API** | `POST /api/admin/content/upload/` |

**Main Flow:**
1. Admin opens Content Management panel
2. Fills metadata: title, description, category, languages, cast, release year
3. Uploads poster and thumbnail → AWS S3 (`posters/`, `thumbnails/`)
4. Uploads source video → AWS S3 (`videos/{id}/source.mp4`)
5. System triggers AWS MediaConvert job
6. MediaConvert outputs HLS renditions: 360p, 480p, 720p, 1080p
7. Master `.m3u8` manifest URL saved to database
8. Admin sets status to `published`
9. Content appears on Home page

<div style="page-break-after: always;"></div>

---

# 6. Business Rules

| Rule ID | Rule Description |
|---------|-----------------|
| BR-001 | Only users with role `subscriber` can access full video streams |
| BR-002 | Signed CloudFront URLs expire after 4 hours |
| BR-003 | JWT access token expires in 15 minutes |
| BR-004 | JWT refresh token expires in 7 days |
| BR-005 | OTP valid for 5 minutes; maximum 3 verification attempts |
| BR-006 | Subscription auto-renews unless cancelled 24 hours before expiry |
| BR-007 | Suspended users (`is_active=false`) cannot login |
| BR-008 | Reviews require user to have watched at least 10% of content |
| BR-009 | API rate limit: 100 req/min (anonymous), 500 req/min (authenticated) |
| BR-010 | All Razorpay webhooks must pass HMAC signature verification |
| BR-011 | Only one active subscription per user at a time |
| BR-012 | Content must be in `published` status to appear in catalog |

<div style="page-break-after: always;"></div>

---

# 7. Database Schema

## 7.1 Entity Relationship Overview

```
users ──┬── profiles (1:1)
        ├── subscriptions ── payments
        ├── watchlists
        ├── watch_history
        ├── reviews
        └── notifications

movies ──┬── categories (M2M)
         └── languages (M2M)

series ──┬── seasons ── episodes
         ├── categories (M2M)
         └── languages (M2M)

subscription_plans ── subscriptions
```

## 7.2 Core Tables

### users
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| email | VARCHAR(255) | Unique, NOT NULL |
| phone | VARCHAR(15) | Unique, nullable |
| password | VARCHAR(255) | Hashed |
| role | VARCHAR(20) | guest / registered / subscriber / admin |
| is_active | BOOLEAN | Default TRUE |
| created_at | TIMESTAMP | Auto |

### movies
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| title | VARCHAR(255) | NOT NULL |
| slug | VARCHAR(255) | Unique, URL-friendly |
| description | TEXT | |
| release_year | INTEGER | |
| duration_minutes | INTEGER | |
| poster_url | VARCHAR(500) | S3 URL |
| hls_manifest_url | VARCHAR(500) | CloudFront HLS URL |
| intro_start/end_seconds | INTEGER | Skip intro markers |
| rating_avg | DECIMAL(3,2) | Computed from reviews |
| view_count | BIGINT | Default 0 |
| status | VARCHAR(20) | draft / processing / published / archived |

### subscription_plans
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| name | VARCHAR(50) | Basic / Premium / Family |
| slug | VARCHAR(50) | Unique |
| price_inr | DECIMAL(10,2) | Monthly price |
| max_screens | INTEGER | Concurrent streams |
| max_quality | VARCHAR(10) | 720p / 1080p |
| razorpay_plan_id | VARCHAR(100) | Razorpay mapping |
| features | JSONB | Feature list |

### subscriptions
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| user_id | UUID | FK → users |
| plan_id | UUID | FK → subscription_plans |
| status | VARCHAR(20) | active / cancelled / expired |
| started_at | TIMESTAMP | |
| expires_at | TIMESTAMP | |
| auto_renew | BOOLEAN | Default TRUE |

### watch_history
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| user_id | UUID | FK → users |
| content_type | VARCHAR(10) | movie / episode |
| content_id | UUID | |
| progress_seconds | INTEGER | Resume position |
| completed | BOOLEAN | Watched 90%+ |

### payments
| Column | Type | Notes |
|--------|------|-------|
| id | UUID | Primary Key |
| user_id | UUID | FK → users |
| razorpay_payment_id | VARCHAR(100) | Unique |
| amount_inr | DECIMAL(10,2) | |
| status | VARCHAR(20) | pending / success / failed |
| invoice_url | VARCHAR(500) | |

<div style="page-break-after: always;"></div>

---

# 8. API Reference

**Base URL:** `http://localhost:8000/api` (dev) | `https://api.streamvault.com/api` (prod)  
**Authentication:** `Authorization: Bearer <access_token>`

## 8.1 Authentication APIs

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register/` | Public | Register new user |
| POST | `/auth/login/` | Public | Email/password login |
| POST | `/auth/otp/send/` | Public | Send OTP to mobile |
| POST | `/auth/otp/verify/` | Public | Verify OTP & login |
| POST | `/auth/password/reset/` | Public | Request password reset |
| POST | `/auth/token/refresh/` | Refresh Token | Refresh access token |

**Register Request:**
```json
{
  "email": "user@example.com",
  "password": "securepass123",
  "full_name": "John Doe",
  "phone": "+919876543210"
}
```

**Register Response:**
```json
{
  "user": { "id": "uuid", "email": "user@example.com", "role": "registered" },
  "tokens": { "access": "eyJ...", "refresh": "eyJ..." }
}
```

## 8.2 Content APIs

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/movies/home/` | Optional | Home page sections |
| GET | `/movies/` | Optional | List all movies |
| GET | `/movies/search/?q=query` | Optional | Search movies & series |
| GET | `/movies/{slug}/` | Optional | Movie details |
| GET | `/movies/{slug}/stream/` | Subscriber | Signed HLS stream URL |
| GET | `/series/` | Optional | List all series |
| GET | `/series/{slug}/` | Optional | Series with seasons/episodes |
| GET | `/episodes/{id}/stream/` | Subscriber | Episode stream URL |

## 8.3 User Feature APIs

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET/PATCH | `/users/profile/` | JWT | Profile management |
| GET/POST | `/watchlist/` | JWT | Watchlist CRUD |
| DELETE | `/watchlist/{type}/{id}/` | JWT | Remove from watchlist |
| GET/POST | `/history/` | JWT | Watch history & progress |
| GET | `/history/continue/` | JWT | Continue watching list |
| GET/POST | `/reviews/` | JWT | Ratings & reviews |

## 8.4 Subscription & Payment APIs

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/subscriptions/plans/` | Public | List subscription plans |
| GET/PATCH | `/subscriptions/me/` | JWT | Current subscription |
| POST | `/subscriptions/create/` | JWT | Create Razorpay order |
| POST | `/subscriptions/verify/` | JWT | Verify payment signature |
| GET | `/payments/history/` | JWT | Payment history |
| POST | `/payments/webhook/` | Razorpay Sig | Webhook handler |

## 8.5 Admin APIs

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/admin/dashboard/` | Admin | Analytics dashboard |
| GET | `/admin/users/` | Admin | List all users |
| PATCH | `/admin/users/{id}/` | Admin | Suspend/activate user |
| POST | `/admin/content/upload/` | Admin | Upload new content |

## 8.6 Error Codes

| HTTP Code | Meaning |
|-----------|---------|
| 400 | Bad request / validation error |
| 401 | Unauthorized / invalid or expired token |
| 403 | Forbidden / subscription required |
| 404 | Resource not found |
| 429 | Rate limit exceeded |
| 500 | Internal server error |

<div style="page-break-after: always;"></div>

---

# 9. Project Folder Structure

```
ott-platform/
├── README.md
├── docs/
│   ├── USE_CASES.md
│   ├── DATABASE_SCHEMA.md
│   ├── API_REFERENCE.md
│   ├── DEPLOYMENT.md
│   └── STREAMVAULT_COMPLETE_DOCUMENTATION.md  ← This document
│
├── backend/                          # Django REST API
│   ├── manage.py
│   ├── requirements.txt
│   ├── .env.example
│   ├── config/
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── apps/
│       ├── accounts/                 # Auth, Profile, OTP, Notifications
│       │   ├── models.py
│       │   ├── views.py
│       │   ├── serializers.py
│       │   ├── permissions.py
│       │   └── urls.py
│       ├── content/                  # Movies, Series, Seasons, Episodes
│       │   ├── models.py
│       │   ├── views.py
│       │   └── serializers.py
│       ├── streaming/                # Watchlist, History, Reviews
│       │   ├── models.py
│       │   ├── services.py           # CloudFront signed URLs
│       │   └── views.py
│       ├── subscriptions/            # Plans, Payments, Razorpay
│       │   ├── models.py
│       │   ├── services.py
│       │   ├── aws_utils.py          # S3 + MediaConvert
│       │   └── views.py
│       └── admin_panel/              # Dashboard, CMS, User mgmt
│           ├── views.py
│           └── urls.py
│
├── frontend/                         # Next.js 15 Web App
│   ├── app/
│   │   ├── page.tsx                  # Home
│   │   ├── login/page.tsx
│   │   ├── signup/page.tsx
│   │   ├── profile/page.tsx
│   │   ├── search/page.tsx
│   │   ├── plans/page.tsx
│   │   ├── movie/[slug]/page.tsx
│   │   ├── series/[slug]/page.tsx
│   │   ├── watch/movie/[slug]/page.tsx
│   │   ├── payment/success/page.tsx
│   │   ├── payment/failed/page.tsx
│   │   └── admin/page.tsx
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── ContentRow.tsx
│   │   ├── VideoPlayer.tsx           # HLS.js player
│   │   └── Providers.tsx
│   ├── store/                        # Redux Toolkit
│   └── lib/api.ts                    # Axios + JWT interceptors
│
└── mobile/                           # React Native Expo
    ├── App.tsx
    ├── app.json
    └── lib/api.ts
```

<div style="page-break-after: always;"></div>

---

# 10. AWS Integration

## 10.1 S3 Bucket Structure

```
streamvault-media/
├── posters/          # Movie/series poster images
├── thumbnails/       # Episode thumbnails
├── trailers/         # Trailer MP4 files
└── videos/
    └── {content-id}/
        ├── source.mp4           # Original upload
        └── hls/
            ├── master.m3u8      # Adaptive manifest
            ├── 360p/playlist.m3u8
            ├── 480p/playlist.m3u8
            ├── 720p/playlist.m3u8
            └── 1080p/playlist.m3u8
```

## 10.2 CloudFront Configuration

| Setting | Value |
|---------|-------|
| Origin | S3 bucket (OAC enabled) |
| Signed URLs | Enabled (RSA key pair) |
| URL Expiry | 4 hours |
| CORS | Enabled for HLS playback |
| Cache Behavior | `.m3u8` → no cache; `.ts` → 24h cache |

## 10.3 MediaConvert Job

Transcodes uploaded source video to 4 HLS renditions:

| Quality | Resolution | Bitrate |
|---------|------------|---------|
| 360p | 640×360 | ~800 Kbps |
| 480p | 854×480 | ~1.2 Mbps |
| 720p | 1280×720 | ~2.5 Mbps |
| 1080p | 1920×1080 | ~5 Mbps |

<div style="page-break-after: always;"></div>

---

# 11. Razorpay Integration

## 11.1 Payment Flow

```
User selects plan
      │
      ▼
Backend creates Razorpay Order (POST /subscriptions/create/)
      │
      ▼
Razorpay Checkout Modal opens in browser
      │
      ▼
User pays via UPI / Card / Netbanking
      │
      ├── Success ──► Frontend calls /subscriptions/verify/
      │                      │
      │                      ▼
      │               Signature verified
      │                      │
      │                      ▼
      │               Subscription activated
      │               Role → subscriber
      │
      └── Failure ──► /payment/failed page
```

## 11.2 Webhook Events

| Event | Action |
|-------|--------|
| `payment.captured` | Mark payment success, activate subscription |
| `subscription.charged` | Extend subscription expiry by 30 days |
| `subscription.cancelled` | Set auto_renew = false |

## 11.3 Security

- All webhooks verified using HMAC SHA256 signature
- Payment signature verified on frontend callback
- Razorpay secret keys stored in environment variables only

<div style="page-break-after: always;"></div>

---

# 12. Security Requirements

| Category | Implementation |
|----------|---------------|
| Authentication | JWT (access 15min + refresh 7 days) with token rotation |
| Authorization | Role-based access control (RBAC) on all protected endpoints |
| Streaming | CloudFront signed URLs with 4-hour expiry |
| Payments | Razorpay HMAC signature verification on webhooks |
| API Protection | Rate limiting (100/min anon, 500/min auth) |
| Transport | HTTPS enforced on all production endpoints |
| Passwords | Django validators (min 8 chars, complexity rules) |
| CORS | Restricted to production frontend domains only |
| Storage | S3 bucket private; access only via CloudFront OAC |
| Admin | is_staff + role=admin required for admin endpoints |

<div style="page-break-after: always;"></div>

---

# 13. Deployment Guide

## 13.1 Prerequisites

- Python 3.11+, Node.js 20+, PostgreSQL 15+, Redis
- AWS Account (S3, CloudFront, MediaConvert)
- Razorpay Account (Live keys for production)
- Domain with SSL certificate

## 13.2 Quick Start (Development)

**Backend:**
```bash
cd ott-platform/backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
python manage.py migrate
python manage.py seed_plans
python manage.py createsuperuser
python manage.py runserver
```

**Frontend:**
```bash
cd ott-platform/frontend
npm install
copy .env.example .env.local
npm run dev
```

**Access:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000/api
- API Docs: http://localhost:8000/api/docs/

## 13.3 Production Deployment

| Component | head | Platform | Command |
|-----------|----------|---------|
| Backend API | AWS EC2 / Railway | `gunicorn config.wsgi:application --workers 4` |
| Frontend | Vercel | `npm run build && vercel deploy` |
| Database | AWS RDS PostgreSQL | Managed instance |
| Media Storage | AWS S3 + CloudFront | CDN for HLS delivery |
| Mobile | Expo EAS | `eas build --platform all` |

## 13.4 Production Checklist

- [ ] DEBUG=False in Django settings
- [ ] Strong SECRET_KEY (50+ characters)
- [ ] HTTPS on all endpoints
- [ ] CloudFront signed URLs enabled
- [ ] CORS restricted to production domain
- [ ] Razorpay live keys configured
- [ ] Webhook URL registered in Razorpay dashboard
- [ ] Database daily backups enabled
- [ ] S3 bucket set to private (CloudFront OAC)
- [ ] Rate limiting enabled
- [ ] Error monitoring (Sentry) configured

<div style="page-break-after: always;"></div>

---

# 14. Non-Functional Requirements

| Category | Requirement | Target |
|----------|-------------|--------|
| Performance | Home page load time | < 2 seconds |
| Performance | Video start time (TTFF) | < 3 seconds |
| Scalability | Concurrent streams | 10,000+ via CloudFront |
| Availability | Uptime SLA | 99.9% |
| Security | All data in transit | HTTPS/TLS 1.2+ |
| Compatibility | Browsers | Chrome, Firefox, Safari, Edge (latest 2 versions) |
| Compatibility | Mobile | iOS 14+, Android 10+ |
| Responsive | Desktop | 1920px, 1440px, 1280px |
| Responsive | Tablet | 768px, 1024px |
| Responsive | Mobile | 375px, 414px |
| Accessibility | Video player | Keyboard controls, captions support |
| Localization | Languages | Multi-language UI + subtitle support |

---

# Appendix A: Frontend Pages

| Page | Route | Description |
|------|-------|-------------|
| Home | `/` | Hero banner + content rows |
| Login | `/login` | Email/password sign in |
| Signup | `/signup` | New account registration |
| Profile | `/profile` | User profile management |
| Search | `/search` | Search movies & series |
| Movie Details | `/movie/[slug]` | Movie info, trailer, watch |
| Series Details | `/series/[slug]` | Seasons & episodes list |
| Watch Movie | `/watch/movie/[slug]` | HLS video player |
| Watchlist | `/watchlist` | User's saved content |
| Plans | `/plans` | Subscription plan selection |
| Payment Success | `/payment/success` | Post-payment confirmation |
| Payment Failed | `/payment/failed` | Payment failure with retry |
| Admin Dashboard | `/admin` | Analytics & management |

---

# Appendix B: Document Information

| Field | Value |
|-------|-------|
| Document Title | StreamVault OTT Platform — Complete Documentation |
| Version | 1.0 |
| Date | June 19, 2026 |
| Author | StreamVault Development Team |
| Classification | Internal / Stakeholder Review |
| Total Use Cases | 20+ detailed use cases |
| Total API Endpoints | 30+ REST endpoints |
| Database Tables | 15 tables |

---

*End of Document — StreamVault OTT Platform Complete Documentation v1.0*
