# MedQuiz – Anatomy Daily Game

## Project Overview
A daily browser-based quiz game for medical students focusing on muscle anatomy (origin & insertion in Latin). Inspired by Wordle's daily game loop. Hosted on Cloudflare Pages + Workers with a D1 database.

---

## Tech Stack
| Layer | Technology |
|---|---|
| Frontend | React (Vite) |
| Hosting | Cloudflare Pages |
| Backend API | Cloudflare Workers |
| Database | Cloudflare D1 (SQLite) |
| State / Identity | Browser Cookie (nickname only) |

---

## Core Game Mechanics

### Daily Game
- Each calendar day has exactly **one quiz** (same questions for all players worldwide, seeded by date)
- Quiz contains **10 questions**
- Players can also access **past days** via an archive/calendar UI
- A player can only submit a score once per day (enforced via cookie + D1)

### Question Format
- **Mode (Phase 1):** Given the **muscle name** (English) → identify the correct **Latin origin** (Origo)
- **Future modes** (implement later, architecture must support):
  - Muscle name → Latin insertion (Insertio)
  - Mixed: random origin or insertion per question
  - Muscle name → Function

### Answer Options
- **4 multiple-choice options** per question
- All options are **real Latin anatomical terms** from the muscle dataset
- Distractors are plausible (same body region, similar sounding terms) — selected by proximity in the dataset or manually curated distractor groups
- Correct answer is always one of the four

### Scoring
```
base_score = 1000 per question (max 10,000 total)
time_penalty = seconds_elapsed * 10 (deducted from total)
wrong_answer_penalty = 200 per wrong attempt (if retry allowed, else just mark wrong)
final_score = max(0, base_score_earned - time_penalty - wrong_answer_penalties)
```
- Timer starts when first question appears
- Timer stops on last question submission
- Score + time displayed at end screen

---

## User Identity
- On first visit: prompt for **nickname** (3–20 chars, alphanumeric + underscores)
- Stored in **browser cookie** (`medquiz_user`, 1 year expiry)
- Cookie contains: `{ nickname, user_id (uuid generated client-side) }`
- No registration, no email, no password
- Nickname shown on leaderboard — player can change it (updates cookie, does not affect historical scores)

---

## Leaderboard
- **Daily Leaderboard:** Top 10 scores for today's quiz date, refreshes each day
- **All-time Leaderboard:** Top 10 highest single-day scores ever
- **Streaks:** Consecutive days played, shown on leaderboard and player result screen
- Leaderboard is global (all players)
- After completing a quiz, player sees their rank for that day

---

## Data Model (Cloudflare D1)

### `muscles` table
```sql
CREATE TABLE muscles (
  id INTEGER PRIMARY KEY,
  name_en TEXT NOT NULL,          -- e.g. "Biceps brachii"
  origo_la TEXT NOT NULL,         -- Latin origin
  insertio_la TEXT NOT NULL,      -- Latin insertion
  functio TEXT,                   -- optional function description
  region TEXT                     -- e.g. "arm", "leg", "back" (for distractor grouping)
);
```

### `daily_quizzes` table
```sql
CREATE TABLE daily_quizzes (
  quiz_date TEXT PRIMARY KEY,     -- ISO date "2025-03-25"
  question_ids TEXT NOT NULL      -- JSON array of 10 muscle IDs e.g. "[3,17,42,...]"
);
```
> Daily quizzes are pre-generated (seeded by date) or generated on first request for that date.

### `scores` table
```sql
CREATE TABLE scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  nickname TEXT NOT NULL,
  quiz_date TEXT NOT NULL,
  score INTEGER NOT NULL,
  time_seconds INTEGER NOT NULL,
  correct_count INTEGER NOT NULL,
  streak INTEGER NOT NULL DEFAULT 0,
  submitted_at TEXT NOT NULL,
  UNIQUE(user_id, quiz_date)      -- one submission per user per day
);
```

---

## API Endpoints (Cloudflare Worker)

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/quiz/:date` | Get questions for a given date (returns muscle names + shuffled options, no answers) |
| `POST` | `/api/quiz/:date/submit` | Submit answers + time → returns score, correct answers, rank |
| `GET` | `/api/leaderboard/daily/:date` | Top 10 for a specific date |
| `GET` | `/api/leaderboard/alltime` | Top 10 all-time scores |
| `GET` | `/api/user/:user_id/streak` | Current streak for a user |

---

## Frontend Pages / Views

```
/                   → Today's game (or redirect to /quiz/today)
/quiz/:date         → Play quiz for a specific date (YYYY-MM-DD)
/archive            → Calendar view of past quizzes
/leaderboard        → Daily + All-time leaderboard tabs
/result/:date       → Score result screen after submission
```

### Component Structure
```
App
├── NicknameModal        (shown on first visit)
├── QuizPage
│   ├── QuestionCard     (muscle name + 4 options)
│   ├── ProgressBar      (1/10 … 10/10)
│   ├── Timer
│   └── ResultScreen     (score, rank, share button)
├── ArchivePage          (calendar grid)
└── LeaderboardPage
    ├── DailyTab
    └── AlltimeTab
```

---

## Muscle Dataset (Seed Data)
Start with **~60–80 muscles** covering:
- Upper extremity: biceps brachii, triceps brachii, deltoid, pectoralis major/minor, trapezius, latissimus dorsi, rotator cuff muscles
- Lower extremity: quadriceps group, hamstrings, gluteus group, gastrocnemius, soleus, tibialis anterior
- Core/back: rectus abdominis, obliques, erector spinae group
- Neck: sternocleidomastoid, scalenes

Each muscle must have: `name_en`, `origo_la`, `insertio_la`, `region`

Distractors for each question: pull 3 wrong `origo_la` values from muscles in the **same region** first, fallback to random if region has fewer than 4 entries.

---

## Styling
- Clean, medical/academic aesthetic
- Dark mode default
- Color scheme: deep navy + white + accent green (correct) / red (wrong)
- Mobile-first, fully responsive
- Subtle animations on correct/wrong answer reveal
- Share button: copies emoji result grid to clipboard (Wordle-style)
  ```
  MedQuiz 2025-03-25
  🟩🟩🟥🟩🟩🟩🟥🟩🟩🟩
  Score: 8,340 | Time: 1:47
  medquiz.com
  ```

---

## Phase 1 Scope (MVP)
- [x] Muscle dataset (~60 muscles) with origo + insertio
- [x] Daily quiz generation (seeded by date)
- [x] Quiz UI: 10 questions, 4 options, timer
- [x] Nickname cookie identity
- [x] Score calculation (time + correctness)
- [x] Score submission + duplicate prevention
- [x] Daily leaderboard
- [x] All-time leaderboard
- [x] Streak tracking
- [x] Archive page (past quizzes)
- [x] Share/copy result

## Phase 2 (future)
- [ ] Additional question modes (insertio, mixed, function)
- [ ] Mode selector UI
- [ ] Difficulty levels
- [ ] Explanatory feedback after each question (anatomy notes)
- [ ] More muscle groups (facial, hand intrinsics, etc.)

---

## Constraints & Notes
- **No auth framework** — keep it cookie-only for simplicity
- **D1 is SQLite** — no JSON operators, use `JSON_EXTRACT` or parse in Worker
- **Worker must handle CORS** for local dev (Vite on localhost:5173)
- **Date logic:** Use UTC date everywhere to avoid timezone issues with daily seeding
- **Seed algorithm:** `seededRandom(date_string)` → deterministic shuffle of muscle IDs → pick 10
- Quiz answers are **never sent to the client** — only muscle names + shuffled option lists; validation happens server-side on submit
