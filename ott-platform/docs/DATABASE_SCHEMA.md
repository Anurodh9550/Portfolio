# StreamVault — PostgreSQL Database Schema

## Entity Relationship Overview

```
users ──┬── profiles
        ├── subscriptions ── payments
        ├── watchlists ── movies/series
        ├── watch_history ── movies/episodes
        ├── reviews ── movies/series
        └── notifications

movies ──┬── categories (M2M)
         ├── languages (M2M)
         └── genres (M2M)

series ──┬── seasons ── episodes
         ├── categories (M2M)
         └── languages (M2M)

subscription_plans ── subscriptions
```

## Tables

### users
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| email | VARCHAR(255) | UNIQUE, NOT NULL |
| phone | VARCHAR(15) | UNIQUE, NULL |
| password | VARCHAR(255) | NOT NULL |
| role | VARCHAR(20) | DEFAULT 'registered' |
| is_active | BOOLEAN | DEFAULT TRUE |
| is_staff | BOOLEAN | DEFAULT FALSE |
| created_at | TIMESTAMP | DEFAULT NOW() |
| updated_at | TIMESTAMP | DEFAULT NOW() |

**Roles:** `guest`, `registered`, `subscriber`, `admin`

### profiles
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → users, UNIQUE |
| full_name | VARCHAR(255) | |
| avatar_url | VARCHAR(500) | |
| preferred_language | VARCHAR(10) | DEFAULT 'en' |
| date_of_birth | DATE | |
| created_at | TIMESTAMP | |

### categories
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| name | VARCHAR(100) | UNIQUE |
| slug | VARCHAR(100) | UNIQUE |
| icon_url | VARCHAR(500) | |

### languages
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| name | VARCHAR(50) | |
| code | VARCHAR(10) | UNIQUE |

### movies
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| title | VARCHAR(255) | NOT NULL |
| slug | VARCHAR(255) | UNIQUE |
| description | TEXT | |
| release_year | INTEGER | |
| duration_minutes | INTEGER | |
| poster_url | VARCHAR(500) | |
| thumbnail_url | VARCHAR(500) | |
| trailer_url | VARCHAR(500) | |
| hls_manifest_url | VARCHAR(500) | |
| intro_start_seconds | INTEGER | DEFAULT 0 |
| intro_end_seconds | INTEGER | DEFAULT 0 |
| rating_avg | DECIMAL(3,2) | DEFAULT 0 |
| view_count | BIGINT | DEFAULT 0 |
| is_featured | BOOLEAN | DEFAULT FALSE |
| status | VARCHAR(20) | DEFAULT 'draft' |
| created_at | TIMESTAMP | |

**Status:** `draft`, `processing`, `published`, `archived`

### series
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| title | VARCHAR(255) | NOT NULL |
| slug | VARCHAR(255) | UNIQUE |
| description | TEXT | |
| poster_url | VARCHAR(500) | |
| thumbnail_url | VARCHAR(500) | |
| trailer_url | VARCHAR(500) | |
| rating_avg | DECIMAL(3,2) | DEFAULT 0 |
| view_count | BIGINT | DEFAULT 0 |
| is_featured | BOOLEAN | DEFAULT FALSE |
| status | VARCHAR(20) | DEFAULT 'draft' |
| created_at | TIMESTAMP | |

### seasons
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| series_id | UUID | FK → series |
| season_number | INTEGER | NOT NULL |
| title | VARCHAR(255) | |
| poster_url | VARCHAR(500) | |

### episodes
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| season_id | UUID | FK → seasons |
| episode_number | INTEGER | NOT NULL |
| title | VARCHAR(255) | NOT NULL |
| description | TEXT | |
| duration_minutes | INTEGER | |
| thumbnail_url | VARCHAR(500) | |
| hls_manifest_url | VARCHAR(500) | |
| intro_start_seconds | INTEGER | DEFAULT 0 |
| intro_end_seconds | INTEGER | DEFAULT 0 |
| view_count | BIGINT | DEFAULT 0 |

### subscription_plans
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| name | VARCHAR(50) | UNIQUE |
| slug | VARCHAR(50) | UNIQUE |
| price_inr | DECIMAL(10,2) | NOT NULL |
| max_screens | INTEGER | DEFAULT 1 |
| max_quality | VARCHAR(10) | DEFAULT '720p' |
| razorpay_plan_id | VARCHAR(100) | |
| features | JSONB | |
| is_active | BOOLEAN | DEFAULT TRUE |

### subscriptions
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → users |
| plan_id | UUID | FK → subscription_plans |
| razorpay_subscription_id | VARCHAR(100) | |
| status | VARCHAR(20) | DEFAULT 'active' |
| started_at | TIMESTAMP | |
| expires_at | TIMESTAMP | |
| auto_renew | BOOLEAN | DEFAULT TRUE |
| created_at | TIMESTAMP | |

**Status:** `active`, `cancelled`, `expired`, `paused`

### payments
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → users |
| subscription_id | UUID | FK → subscriptions |
| razorpay_payment_id | VARCHAR(100) | UNIQUE |
| razorpay_order_id | VARCHAR(100) | |
| amount_inr | DECIMAL(10,2) | |
| status | VARCHAR(20) | |
| invoice_url | VARCHAR(500) | |
| paid_at | TIMESTAMP | |
| created_at | TIMESTAMP | |

### watchlists
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → users |
| content_type | VARCHAR(10) | 'movie' or 'series' |
| content_id | UUID | NOT NULL |
| added_at | TIMESTAMP | DEFAULT NOW() |

**Unique:** (user_id, content_type, content_id)

### watch_history
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → users |
| content_type | VARCHAR(10) | 'movie' or 'episode' |
| content_id | UUID | NOT NULL |
| progress_seconds | INTEGER | DEFAULT 0 |
| duration_seconds | INTEGER | |
| completed | BOOLEAN | DEFAULT FALSE |
| last_watched_at | TIMESTAMP | DEFAULT NOW() |

**Unique:** (user_id, content_type, content_id)

### reviews
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → users |
| content_type | VARCHAR(10) | |
| content_id | UUID | |
| rating | INTEGER | CHECK 1-5 |
| comment | TEXT | |
| created_at | TIMESTAMP | |

**Unique:** (user_id, content_type, content_id)

### notifications
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| user_id | UUID | FK → users |
| title | VARCHAR(255) | |
| message | TEXT | |
| type | VARCHAR(50) | |
| is_read | BOOLEAN | DEFAULT FALSE |
| created_at | TIMESTAMP | |

### otp_codes
| Column | Type | Constraints |
|--------|------|-------------|
| id | UUID | PK |
| phone | VARCHAR(15) | NOT NULL |
| code | VARCHAR(6) | NOT NULL |
| attempts | INTEGER | DEFAULT 0 |
| expires_at | TIMESTAMP | |
| created_at | TIMESTAMP | |

## Indexes

```sql
CREATE INDEX idx_movies_status ON movies(status);
CREATE INDEX idx_movies_featured ON movies(is_featured) WHERE is_featured = TRUE;
CREATE INDEX idx_watch_history_user ON watch_history(user_id, last_watched_at DESC);
CREATE INDEX idx_subscriptions_user_status ON subscriptions(user_id, status);
CREATE INDEX idx_payments_user ON payments(user_id, created_at DESC);
CREATE INDEX idx_reviews_content_ content ON reviews(content_type, content_id);
```
