# MedQuiz — Anatomy Daily

A daily anatomy quiz game for medical students, inspired by Wordle.
Built with React + Vite (frontend) and Cloudflare Workers + D1 (backend).

---

## Local Development

### Prerequisites
- Node.js 18+
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-and-update/) (`npm install -g wrangler`)
- A Cloudflare account (for D1)

### 1. Install dependencies

```bash
cd frontend && npm install
```

### 2. Create D1 database (one-time)

```bash
cd worker
wrangler d1 create medquiz-db
```

Copy the `database_id` from the output into `worker/wrangler.toml`.

### 3. Initialize schema and seed data

```bash
# From the repo root
wrangler d1 execute medquiz-db --local --file=db/schema.sql
wrangler d1 execute medquiz-db --local --file=db/seed.sql
```

### 4. Start the Worker (API)

```bash
cd worker
wrangler dev --local
# Worker runs on http://localhost:8787
```

### 5. Start the Frontend

```bash
cd frontend
npm run dev
# Vite dev server on http://localhost:5173
# API requests are proxied to localhost:8787
```

---

## Deployment to Cloudflare

### 1. Push schema + seed to production D1

```bash
wrangler d1 execute medquiz-db --file=db/schema.sql
wrangler d1 execute medquiz-db --file=db/seed.sql
```

### 2. Deploy the Worker

```bash
cd worker
wrangler deploy
```

### 3. Deploy Frontend to Cloudflare Pages

```bash
cd frontend
npm run build
# Then upload the `dist/` folder via Cloudflare Pages dashboard,
# or connect the Git repo and set:
#   Build command: npm run build
#   Build output dir: dist
#   Root directory: frontend
```

### 4. Configure custom domain (optional)

In the Cloudflare Pages dashboard → Custom Domains → add your domain.

---

## Project Structure

```
medquiz/
├── frontend/          # React + Vite app
│   └── src/
│       ├── components/   # NicknameModal, QuestionCard, Timer, etc.
│       ├── pages/        # QuizPage, ArchivePage, LeaderboardPage
│       └── utils/        # API helpers, cookie utils
├── worker/            # Cloudflare Worker (REST API)
│   ├── src/index.js
│   └── wrangler.toml
└── db/
    ├── schema.sql     # D1 table definitions
    └── seed.sql       # 70 muscles with Latin anatomy
```

---

## Scoring

```
base_score     = correct_answers × 1000     (max 10,000)
time_penalty   = seconds_elapsed × 10
final_score    = max(0, base_score − time_penalty)
```
