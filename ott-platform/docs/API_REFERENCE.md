# StreamVault API Reference

Base URL: `http://localhost:8000/api` (dev) | `https://api.streamvault.com/api` (prod)

Authentication: `Authorization: Bearer <access_token>`

---

## Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/auth/register/` | Public | Register new user |
| POST | `/auth/login/` | Public | Email/password login |
| POST | `/auth/otp/send/` | Public | Send OTP to mobile |
| POST | `/auth/otp/verify/` | Public | Verify OTP & login |
| POST | `/auth/password/reset/` | Public | Request password reset |
| POST | `/auth/token/refresh/` | Refresh | Refresh access token |

### Register

```json
POST /auth/register/
{
  "email": "user@example.com",
  "password": "securepass123",
  "full_name": "John Doe",
  "phone": "+919876543210"
}
```

### Response

```json
{
  "user": { "id": "uuid", "email": "...", "role": "registered" },
  "tokens": { "access": "...", "refresh": "..." }
}
```

---

## Movies

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/movies/home/` | Optional | Home page data |
| GET | `/movies/` | Optional | List movies |
| GET | `/movies/search/?q=query` | Optional | Search |
| GET | `/movies/{slug}/` | Optional | Movie details |
| GET | `/movies/{slug}/stream/` | Subscriber | HLS stream URL |

---

## Series & Episodes

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/series/` | Optional | List series |
| GET | `/series/{slug}/` | Optional | Series with seasons |
| GET | `/episodes/{id}/` | Optional | Episode details |
| GET | `/episodes/{id}/stream/` | Subscriber | Episode stream |

---

## Watchlist & History

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/watchlist/` | JWT | Get watchlist |
| POST | `/watchlist/` | JWT | Add to watchlist |
| DELETE | `/watchlist/{type}/{id}/` | JWT | Remove item |
| GET | `/history/` | JWT | Watch history |
| POST | `/history/` | JWT | Update progress |
| GET | `/history/continue/` | JWT | Continue watching |

---

## Reviews

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/reviews/?content_type=movie&content_id=uuid` | Optional | List reviews |
| POST | `/reviews/` | JWT | Submit review |

---

## Subscriptions & Payments

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/subscriptions/plans/` | Public | List plans |
| GET | `/subscriptions/me/` | JWT | Current subscription |
| POST | `/subscriptions/create/` | JWT | Create Razorpay order |
| POST | `/subscriptions/verify/` | JWT | Verify payment |
| GET | `/payments/history/` | JWT | Payment history |
| POST | `/payments/webhook/` | Razorpay Sig | Webhook handler |

---

## Admin

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/admin/dashboard/` | Admin | Analytics |
| GET | `/admin/users/` | Admin | List users |
| PATCH | `/admin/users/{id}/` | Admin | Update user |
| POST | `/admin/content/upload/` | Admin | Upload content |

---

## Error Codes

| Code | Meaning |
|------|---------|
| 400 | Bad request / validation error |
| 401 | Unauthorized / invalid token |
| 403 | Forbidden / subscription required |
| 404 | Resource not found |
| 429 | Rate limit exceeded |
| 500 | Server error |
