# APIHub

Free mock REST API platform for frontend developers, built with **Node.js + Express + TypeScript** (`backend/`) and **React + Vite + TypeScript** (`frontend/`).

## Features
- **Free Developer Accounts & API Keys** (`/auth/register`, `/auth/login`, `/keys`) with up to 5 keys per free account, request counting, enable/disable toggle, and future-ready `plan` tiers.
- **6 Pre-built Mock Datasets** under `/api/v1/*`: `users`, `products`, `posts`, `comments`, `carts`, and `todos` (plus `/api/v1/posts/:id/comments`).
- **Query Utilities**: pagination (`?page=1&limit=10`), full-text search (`?q=...`), exact & range filtering (`?category=electronics`, `?price_gte=50&price_lte=200`), sorting (`?sort=price&order=asc`), field selection (`?fields=id,title,price`), simulated network delay (`?delay=1000`), and simulated HTTP status codes (`?status=500`).
- **Interactive Developer Portal**: sign up to get an instant free API key, browse datasets, and test live endpoints in the browser.

## Running Locally

### Quick Start (both backend & frontend)
From the root directory:
```bash
cp .env.example .env
# Update DATABASE_URL and JWT_SECRET in .env if needed
npm run install:all
npm run dev
```
This starts:
- **Backend** on `http://localhost:4000`
- **Frontend** on `http://localhost:5173` (Vite proxies `/auth`, `/keys`, `/api`, and `/health` to `http://localhost:4000`)

### Or Run Separately
```bash
# Backend (port 4000)
cd backend && npm run dev

# Frontend (port 5173)
cd frontend && npm run dev
```
