# StreamVault OTT Platform — Use Case Specification

**Document Version:** 1.0  
**Date:** June 19, 2026  
**Status:** Production Ready  
**Prepared For:** Development & Stakeholder Review

---

## Table of Contents

1. [Executive Summary](#1-executive-summary)
2. [Actors & Roles](#2-actors--roles)
3. [System Overview](#3-system-overview)
4. [Use Case Diagrams](#4-use-case-diagrams)
5. [Detailed Use Cases](#5-detailed-use-cases)
6. [Business Rules](#6-business-rules)
7. [Non-Functional Requirements](#7-non-functional-requirements)

---

## 1. Executive Summary

StreamVault is a production-ready Over-The-Top (OTT) streaming platform delivering movies, series, and live content with subscription-based monetization. The platform supports web (Next.js), mobile (React Native Expo), and admin operations via a unified Django REST API backend.

**Primary Goals:**
- Deliver Netflix-style user experience with HLS adaptive streaming
- Support multi-tier subscriptions via Razorpay
- Enable content administrators to manage catalog at scale
- Ensure secure, role-based access to premium content

---

## 2. Actors & Roles

| Actor | Description | System Role |
|-------|-------------|-------------|
| **Guest User** | Unauthenticated visitor | `guest` |
| **Registered User** | Signed-up user without active subscription | `registered` |
| **Subscriber** | User with active paid subscription | `subscriber` |
| **Admin** | Platform administrator / content manager | `admin` |
| **Payment Gateway** | Razorpay external system | External |
| **AWS Services** | S3, CloudFront, MediaConvert | External |

### Role Permissions Matrix

| Feature | Guest | Registered | Subscriber | Admin |
|---------|:-----:|:----------:|:----------:|:-----:|
| Browse catalog | ✓ | ✓ | ✓ | ✓ |
| Watch trailers | ✓ | ✓ | ✓ | ✓ |
| Search content | ✓ | ✓ | ✓ | ✓ |
| Create account | ✓ | — | — | — |
| Manage profile | — | ✓ | ✓ | ✓ |
| Watchlist / Favorites | — | ✓ | ✓ | ✓ |
| Watch full content | — | — | ✓ | ✓ |
| Rate & review | — | ✓ | ✓ | ✓ |
| Subscribe / Pay | — | ✓ | ✓ | — |
| Upload content | — | — | — | ✓ |
| User management | — | — | — | ✓ |
| Analytics dashboard | — | — | — | ✓ |

---

## 3. System Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT APPLICATIONS                       │
├─────────────────┬─────────────────┬─────────────────────────────┤
│   Web (Next.js) │  Mobile (Expo)  │     Admin Dashboard         │
└────────┬────────┴────────┬────────┴──────────────┬──────────────┘
         │                 │                       │
         └─────────────────┼───────────────────────┘
                           │ HTTPS / REST / JWT
                  ┌────────▼────────┐
                  │  Django REST API │
                  │  Rate Limiting   │
                  │  RBAC Middleware │
                  └────────┬────────┘
         ┌─────────────────┼─────────────────┐
         │                 │                 │
  ┌──────▼──────┐   ┌──────▼──────┐   ┌──────▼──────┐
  │ PostgreSQL  │   │   AWS S3    │   │  Razorpay   │
  │   Database  │   │  + CloudFront│   │  Payments   │
  └─────────────┘   │  + MediaConvert│  └─────────────┘
                    └─────────────┘
```

---

## 4. Use Case Diagrams

### 4.1 Authentication Module

```mermaid
graph TB
    Guest((Guest User))
    Registered((Registered User))
    
    Guest --> UC1[Register with Email]
    Guest --> UC2[Login with Email]
    Guest --> UC3[Login with Mobile OTP]
    Guest --> UC4[Forgot Password]
    
    Registered --> UC5[Manage Profile]
    Registered --> UC6[Refresh JWT Token]
    Registered --> UC7[Logout]
```

### 4.2 Content Consumption Module

```mermaid
graph TB
    Guest((Guest))
    Subscriber((Subscriber))
    
    Guest --> UC10[Browse Home Page]
    Guest --> UC11[Search Content]
    Guest --> UC12[View Movie/Series Details]
    Guest --> UC13[Watch Trailer]
    
    Subscriber --> UC14[Watch Full Video]
    Subscriber --> UC15[Continue Watching]
    Subscriber --> UC16[Manage Watchlist]
    Subscriber --> UC17[Rate & Review]
    Subscriber --> UC18[Select Video Quality]
    Subscriber --> UC19[Enable Subtitles]
    Subscriber --> UC20[Auto Next Episode]
```

### 4.3 Subscription Module

```mermaid
graph TB
    Registered((Registered User))
    Subscriber((Subscriber))
    Razorpay((Razorpay))
    
    Registered --> UC30[View Subscription Plans]
    Registered --> UC31[Subscribe to Plan]
    UC31 --> Razorpay
    Razorpay --> UC32[Payment Webhook]
    UC32 --> Subscriber
    
    Subscriber --> UC33[Manage Subscription]
    Subscriber --> UC34[View Payment History]
    Subscriber --> UC35[Download Invoice]
    Subscriber --> UC36[Cancel Auto-Renewal]
```

### 4.4 Admin Module

```mermaid
graph TB
    Admin((Admin))
    AWS((AWS))
    
    Admin --> UC40[View Dashboard Analytics]
    Admin --> UC41[Upload Movie/Series]
    UC41 --> AWS
    Admin --> UC42[Manage Seasons & Episodes]
    Admin --> UC43[Manage Categories]
    Admin --> UC44[Manage Users]
    Admin --> UC45[View Subscriptions & Revenue]
    Admin --> UC46[Suspend/Activate Users]
```

---

## 5. Detailed Use Cases

### UC-001: User Registration

| Field | Value |
|-------|-------|
| **ID** | UC-001 |
| **Name** | User Registration |
| **Actor** | Guest User |
| **Precondition** | User is not logged in |
| **Postcondition** | User account created with role `registered` |

**Main Flow:**
1. User navigates to Signup page
2. User enters email, password, full name, and optional phone
3. System validates input (email format, password strength ≥ 8 chars)
4. System creates User and Profile records
5. System sends welcome notification
6. System returns JWT access + refresh tokens
7. User is redirected to Home page

**Alternate Flows:**
- **A1:** Email already exists → Display error "Account already exists"
- **A2:** Invalid phone format → Display validation error

**API:** `POST /api/auth/register/`

---

### UC-002: Login with Email

| Field | Value |
|-------|-------|
| **ID** | UC-002 |
| **Name** | Email Login |
| **Actor** | Guest User |
| **Precondition** | User has registered account |
| **Postcondition** | User authenticated with valid JWT |

**Main Flow:**
1. User enters email and password on Login page
2. System validates credentials
3. System issues access token (15 min) and refresh token (7 days)
4. Frontend stores tokens securely
5. User redirected to Home with personalized content

**Alternate Flows:**
- **A1:** Invalid credentials → 401 Unauthorized
- **A2:** Account suspended → 403 Forbidden with message

**API:** `POST /api/auth/login/`

---

### UC-003: Login with Mobile OTP

| Field | Value |
|-------|-------|
| **ID** | UC-003 |
| **Name** | Mobile OTP Login |
| **Actor** | Guest User |
| **Precondition** | User has phone number registered |
| **Postcondition** | User authenticated via OTP verification |

**Main Flow:**
1. User enters mobile number
2. System generates 6-digit OTP (valid 5 minutes)
3. System sends OTP via SMS gateway
4. User enters OTP
5. System verifies OTP and issues JWT tokens

**API:** `POST /api/auth/otp/send/` → `POST /api/auth/otp/verify/`

---

### UC-010: Browse Home Page

| Field | Value |
|-------|-------|
| **ID** | UC-010 |
| **Name** | Browse Home Page |
| **Actor** | All Users |
| **Precondition** | None |
| **Postcondition** | User views curated content sections |

**Main Flow:**
1. User opens Home page
2. System displays hero banner (featured content)
3. System loads sections: Trending, Latest Releases, Popular Series, Categories
4. Subscriber sees "Continue Watching" row
5. User clicks content card → navigates to details page

**API:** `GET /api/movies/home/`

---

### UC-014: Watch Full Video (HLS Streaming)

| Field | Value |
|-------|-------|
| **ID** | UC-014 |
| **Name** | Watch Full Video |
| **Actor** | Subscriber |
| **Precondition** | Active subscription; content not geo-blocked |
| **Postcondition** | Playback session recorded in watch history |

**Main Flow:**
1. Subscriber clicks "Watch Now" on content details
2. System verifies subscription status and role
3. System generates signed CloudFront URL (expires in 4 hours)
4. Frontend loads HLS player with `.m3u8` manifest
5. Player selects adaptive bitrate (360p–1080p)
6. System saves playback position every 30 seconds
7. On completion, updates watch history

**Alternate Flows:**
- **A1:** No subscription → Redirect to Plans page
- **A2:** Expired subscription → Show renewal prompt
- **A3:** Resume playback → Load saved position from history

**API:** `GET /api/movies/{id}/stream/` or `GET /api/episodes/{id}/stream/`

**Streaming Features:**
- Adaptive bitrate (360p, 480p, 720p, 1080p)
- Resume playback
- Skip intro (if markers set)
- Auto next episode (series)
- Playback speed (0.5x–2x)
- Picture-in-Picture
- Fullscreen
- Multi-language audio & subtitles

---

### UC-031: Subscribe to Plan

| Field | Value |
|-------|-------|
| **ID** | UC-031 |
| **Name** | Subscribe to Plan |
| **Actor** | Registered User |
| **Precondition** | User logged in; no active subscription |
| **Postcondition** | Subscription activated; role upgraded to `subscriber` |

**Subscription Plans:**

| Plan | Price (INR/month) | Screens | Quality | Features |
|------|-------------------|---------|---------|----------|
| Basic | ₹149 | 1 | 720p | Mobile & Web |
| Premium | ₹299 | 2 | 1080p | All devices, HDR |
| Family | ₹499 | 4 | 1080p | 4 profiles, parental controls |

**Main Flow:**
1. User views Plans page
2. User selects plan (Basic / Premium / Family)
3. System creates Razorpay subscription order
4. Razorpay checkout modal opens
5. User completes payment
6. Razorpay sends webhook to backend
7. System validates payment signature
8. System activates subscription, sets expiry date
9. User role updated to `subscriber`
10. Redirect to Payment Success page

**Alternate Flows:**
- **A1:** Payment failed → Payment Failed page with retry option
- **A2:** Webhook verification fails → Log error, manual reconciliation

**API:** `POST /api/subscriptions/create/` → Razorpay → `POST /api/payments/webhook/`

---

### UC-041: Upload Movie (Admin)

| Field | Value |
|-------|-------|
| **ID** | UC-041 |
| **Name** | Upload Movie |
| **Actor** | Admin |
| **Precondition** | Admin authenticated |
| **Postcondition** | Movie transcoded and published |

**Main Flow:**
1. Admin opens Content Management → Upload Movie
2. Admin fills metadata: title, description, category, languages, cast
3. Admin uploads poster and thumbnail to S3
4. Admin uploads source video file to S3
5. System triggers AWS MediaConvert job
6. MediaConvert outputs HLS renditions: 360p, 480p, 720p, 1080p
7. System stores manifest URLs in database
8. Admin sets status to "Published"
9. Content appears on Home page

**API:** `POST /api/admin/movies/upload/`

---

### UC-040: Admin Dashboard Analytics

| Field | Value |
|-------|-------|
| **ID** | UC-040 |
| **Name** | View Dashboard Analytics |
| **Actor** | Admin |
| **Precondition** | Admin role |
| **Postcondition** | Analytics displayed |

**Metrics Displayed:**
- Total registered users
- Active subscriptions count
- Total revenue (monthly / all-time)
- Most watched content (top 10)
- Daily active users (7-day chart)
- New signups today
- Subscription churn rate

**API:** `GET /api/admin/dashboard/`

---

## 6. Business Rules

| Rule ID | Description |
|---------|-------------|
| BR-001 | Only subscribers can access full video streams |
| BR-002 | Signed CloudFront URLs expire after 4 hours |
| BR-003 | JWT access token expires in 15 minutes |
| BR-004 | Refresh token expires in 7 days |
| BR-005 | OTP valid for 5 minutes; max 3 attempts |
| BR-006 | Subscription auto-renews unless cancelled 24h before expiry |
| BR-007 | Suspended users cannot login |
| BR-008 | Reviews require user to have watched ≥ 10% of content |
| BR-009 | API rate limit: 100 requests/minute per IP (anonymous), 500/min (authenticated) |
| BR-010 | Payment webhooks must pass Razorpay signature verification |

---

## 7. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| **Performance** | Home page load < 2s; video start < 3s |
| **Scalability** | Support 10,000 concurrent streams via CloudFront |
| **Security** | HTTPS only; JWT; signed URLs; RBAC; CSRF protection |
| **Availability** | 99.9% uptime SLA |
| **Compatibility** | Chrome, Firefox, Safari, Edge; iOS 14+; Android 10+ |
| **Responsive** | Desktop (1920px), Tablet (768px), Mobile (375px) |

---

## Appendix A: API Endpoint Summary

| Module | Method | Endpoint | Auth |
|--------|--------|----------|------|
| Auth | POST | `/api/auth/register/` | Public |
| Auth | POST | `/api/auth/login/` | Public |
| Auth | POST | `/api/auth/otp/send/` | Public |
| Auth | POST | `/api/auth/otp/verify/` | Public |
| Auth | POST | `/api/auth/token/refresh/` | Refresh Token |
| Auth | POST | `/api/auth/password/reset/` | Public |
| Users | GET/PATCH | `/api/users/profile/` | JWT |
| Movies | GET | `/api/movies/` | Optional |
| Movies | GET | `/api/movies/home/` | Optional |
| Movies | GET | `/api/movies/{id}/stream/` | Subscriber |
| Series | GET | `/api/series/` | Optional |
| Episodes | GET | `/api/episodes/{id}/stream/` | Subscriber |
| Watchlist | GET/POST/DELETE | `/api/watchlist/` | JWT |
| History | GET/POST | `/api/history/` | JWT |
| Reviews | GET/POST | `/api/reviews/` | JWT |
| Subscriptions | GET/POST | `/api/subscriptions/` | JWT |
| Payments | POST | `/api/payments/webhook/` | Razorpay Sig |
| Admin | GET | `/api/admin/dashboard/` | Admin |

---

*End of Document — StreamVault OTT Platform Use Case Specification v1.0*
