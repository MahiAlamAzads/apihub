# APIHub

Free mock REST API platform for frontend developers, built with **Node.js + Express + TypeScript** (`backend/`) and **Next.js + React + TypeScript** (`frontend/`).

## Features
- **Free Developer Accounts & API Keys** (`/auth/register`, `/auth/login`, `/keys`) with up to 5 keys per free account, request counting, enable/disable toggle, and future-ready `plan` tiers.
- **6 Pre-built Mock Datasets** under `/api/v1/*`: `users`, `products`, `posts`, `comments`, `carts`, and `todos` (plus `/api/v1/posts/:id/comments`).
- **Query Utilities**: pagination (`?page=1&limit=10`), full-text search (`?q=...`), exact & range filtering (`?category=electronics`, `?price_gte=50&price_lte=200`), sorting (`?sort=price&order=asc`), field selection (`?fields=id,title,price`), simulated network delay (`?delay=1000`), and simulated HTTP status codes (`?status=500`).
- **Interactive Developer Portal**: sign up to get an instant free API key, browse datasets, and test live endpoints in the browser.

## Running Locally

### Quick Start (all services, gateway & frontend)
From the root directory:
```bash
cp .env.example .env
# Update DATABASE_URL and JWT_SECRET in .env if needed
npm run install:all
npm run dev
```
Each service runs independently on its own port locally (or on a separate host/device by changing its `*_SERVICE_URL` in `.env`):

| App / Service | Default Port | Env Variable |
| --- | --- | --- |
| Frontend (Next.js) | `http://localhost:5173` | — |
| API Gateway (`backend/`) | `http://localhost:4000` | `PORT` |
| `ecommerce-service` | `http://localhost:4001` | `ECOMMERCE_SERVICE_URL` |
| `social-service` | `http://localhost:4002` | `SOCIAL_SERVICE_URL` |
| `finance-service` | `http://localhost:4003` | `FINANCE_SERVICE_URL` |
| `productivity-service` | `http://localhost:4004` | `PRODUCTIVITY_SERVICE_URL` |
| `entertainment-service` | `http://localhost:4005` | `ENTERTAINMENT_SERVICE_URL` |
| `reference-service` | `http://localhost:4006` | `REFERENCE_SERVICE_URL` |
| `aicanner-service` | `http://localhost:4007` | `AICANNER_SERVICE_URL` |

### Or Run Separately
```bash
# Gateway (port 4000)
npm run dev:gateway

# All microservices (ports 4001-4007)
npm run dev:services

# Frontend (port 5173)
npm run dev:frontend
```
