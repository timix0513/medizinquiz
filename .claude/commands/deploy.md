Deploy the MedQuiz app to Cloudflare. Follow these steps exactly:

## Setup check
First verify wrangler is logged in by running `wrangler whoami` from the `medquiz/worker` directory. The OAuth token must show `workers (write)`, `d1 (write)` and `pages (write)` in its permissions. If not logged in, tell the user to run `wrangler login` and try again.

## Deployment steps

All paths are relative to the project root `/Users/timo/Documents/Medizin Spiel/medquiz/`.

**Step 1 — Deploy Worker**
Run from `worker/`:
```
wrangler deploy
```
Expected output contains: `https://medquiz-worker.wagners-timo.workers.dev`
If it fails, show the error and stop.

**Step 2 — Seed database (ask first)**
Ask the user: "Soll die Datenbank neu geseeded werden? (schema + 70 Muskeln). Nur nötig wenn die DB leer ist oder zurückgesetzt wurde."

If yes, run from `worker/`:
```
wrangler d1 execute medquiz-db --remote --file=../db/schema.sql
wrangler d1 execute medquiz-db --remote --file=../db/seed.sql
```

**Step 3 — Build Frontend**
Run from `frontend/`:
```
VITE_API_BASE=https://medquiz-worker.wagners-timo.workers.dev/api npm run build
```
Expected output: `✓ built in ...ms`

**Step 4 — Deploy Frontend to Pages**
Run from `frontend/`:
```
wrangler pages deploy dist --project-name=medquiz --branch=main
```
Expected output contains: `medquiz-cbt.pages.dev`

## After deploy
Report back:
- Worker URL: https://medquiz-worker.wagners-timo.workers.dev
- Frontend URL: https://medquiz-cbt.pages.dev
- Whether DB was re-seeded
- Any errors encountered

## Key facts
- D1 database name: `medquiz-db`, ID: `14eca0f2-0fe8-41fd-b44f-0c310437f882`
- Cloudflare Account ID: `de1247e97ae956b132e3207afd7822bb`
- Pages project name: `medquiz`
- Worker name: `medquiz-worker`
- No API token needed — wrangler OAuth session has all required permissions
- Full deploy docs: `medquiz/DEPLOY.md`
