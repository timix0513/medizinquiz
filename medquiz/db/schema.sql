-- MedQuiz D1 Schema

CREATE TABLE IF NOT EXISTS muscles (
  id INTEGER PRIMARY KEY,
  name_en TEXT NOT NULL,
  origo_la TEXT NOT NULL,
  insertio_la TEXT NOT NULL,
  functio TEXT,
  region TEXT
);

CREATE TABLE IF NOT EXISTS daily_quizzes (
  quiz_date TEXT PRIMARY KEY,
  question_ids TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS scores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL,
  nickname TEXT NOT NULL,
  quiz_date TEXT NOT NULL,
  score INTEGER NOT NULL,
  time_seconds INTEGER NOT NULL,
  correct_count INTEGER NOT NULL,
  streak INTEGER NOT NULL DEFAULT 0,
  submitted_at TEXT NOT NULL,
  UNIQUE(user_id, quiz_date)
);

CREATE INDEX IF NOT EXISTS idx_scores_quiz_date ON scores(quiz_date);
CREATE INDEX IF NOT EXISTS idx_scores_user_id ON scores(user_id);
CREATE INDEX IF NOT EXISTS idx_scores_score ON scores(score DESC);
