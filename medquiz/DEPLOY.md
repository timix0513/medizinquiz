# MedQuiz — Deployment Guide

## Live URLs

| Service | URL |
|---|---|
| Frontend (Cloudflare Pages) | https://medquiz-cbt.pages.dev |
| Worker (Cloudflare Workers) | https://medquiz-worker.wagners-timo.workers.dev |
| D1 Database | `medquiz-db` · ID: `14eca0f2-0fe8-41fd-b44f-0c310437f882` |

---

## Prerequisites

- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/) installed (`npm i -g wrangler`)
- Logged in via `wrangler login` (OAuth — no API token needed for deploy)
- Node.js + npm

Verify login:
```bash
wrangler whoami
```

---

## Project Structure

```
medquiz/
├── db/
│   ├── schema.sql        — 3 tables: muscles, daily_quizzes, scores
│   └── seed.sql          — 70 muscles with Latin anatomical terms
├── worker/
│   ├── src/index.js      — Cloudflare Worker API
│   └── wrangler.toml     — D1 binding + worker config
└── frontend/
    ├── src/
    │   └── utils/api.js  — uses VITE_API_BASE env var for prod API URL
    └── vite.config.js    — proxies /api → localhost:8787 in dev
```

---

## Local Development

```bash
# 1. Seed local D1
cd medquiz/worker
wrangler d1 execute medquiz-db --local --file=../db/schema.sql
wrangler d1 execute medquiz-db --local --file=../db/seed.sql

# 2. Start Worker (terminal 1)
wrangler dev --local

# 3. Start Frontend (terminal 2)
cd ../frontend
npm install
npm run dev
# → http://localhost:5173
```

---

## Production Deployment

### 1. Deploy Worker

```bash
cd medquiz/worker
wrangler deploy
```

Output: `https://medquiz-worker.wagners-timo.workers.dev`

### 2. (First time only) Seed remote D1 database

```bash
wrangler d1 execute medquiz-db --remote --file=../db/schema.sql
wrangler d1 execute medquiz-db --remote --file=../db/seed.sql
```

### 3. Build & Deploy Frontend

```bash
cd medquiz/frontend
VITE_API_BASE=https://medquiz-worker.wagners-timo.workers.dev/api npm run build
wrangler pages deploy dist --project-name=medquiz --branch=main
```

---

## Re-seed / Reset Database

To wipe and re-seed the remote database:

```bash
cd medquiz/worker
wrangler d1 execute medquiz-db --remote --command="DROP TABLE IF EXISTS scores; DROP TABLE IF EXISTS daily_quizzes; DROP TABLE IF EXISTS muscles;"
wrangler d1 execute medquiz-db --remote --file=../db/schema.sql
wrangler d1 execute medquiz-db --remote --file=../db/seed.sql
```

---

## Environment Variables

| Variable | Used in | Value |
|---|---|---|
| `VITE_API_BASE` | Frontend build | `https://medquiz-worker.wagners-timo.workers.dev/api` |
| `ENVIRONMENT` | Worker (wrangler.toml) | `production` |

---

## Cloudflare Resources

| Resource | Name | ID |
|---|---|---|
| D1 Database | `medquiz-db` | `14eca0f2-0fe8-41fd-b44f-0c310437f882` |
| Worker | `medquiz-worker` | — |
| Pages Project | `medquiz` | — |
| Account ID | — | `de1247e97ae956b132e3207afd7822bb` |
