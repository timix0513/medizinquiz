// MedQuiz Cloudflare Worker — API

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json', ...CORS_HEADERS },
  });
}

function err(msg, status = 400) {
  return json({ error: msg }, status);
}

// --- Seeded RNG (mulberry32) ---
function seededRandom(seed) {
  let s = seed;
  return function () {
    s |= 0; s = s + 0x6d2b79f5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}

function dateToSeed(dateStr) {
  // "2025-03-25" -> integer seed
  let h = 0;
  for (let i = 0; i < dateStr.length; i++) {
    h = Math.imul(31, h) + dateStr.charCodeAt(i) | 0;
  }
  return h;
}

function shuffleWithRng(arr, rng) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// --- Daily quiz generation ---
async function getOrCreateDailyQuiz(db, dateStr) {
  // Check cache
  const cached = await db.prepare('SELECT question_ids FROM daily_quizzes WHERE quiz_date = ?')
    .bind(dateStr).first();
  if (cached) {
    return JSON.parse(cached.question_ids);
  }

  // Generate deterministically from date seed
  const allMuscles = await db.prepare('SELECT id FROM muscles').all();
  const ids = allMuscles.results.map(r => r.id);
  const rng = seededRandom(dateToSeed(dateStr));
  const shuffled = shuffleWithRng(ids, rng);
  const picked = shuffled.slice(0, 10);

  await db.prepare('INSERT INTO daily_quizzes (quiz_date, question_ids) VALUES (?, ?)')
    .bind(dateStr, JSON.stringify(picked)).run();

  return picked;
}

// --- Distractor selection ---
async function getDistractors(db, correctMuscle, field, count = 3) {
  // Prefer same region, fallback to random
  const sameRegion = await db.prepare(
    `SELECT ${field} FROM muscles WHERE region = ? AND id != ? ORDER BY RANDOM() LIMIT ?`
  ).bind(correctMuscle.region, correctMuscle.id, count).all();

  const chosen = sameRegion.results.map(r => r[field]);

  if (chosen.length < count) {
    const needed = count - chosen.length;
    const excludeIds = [correctMuscle.id];
    const placeholders = excludeIds.map(() => '?').join(',');
    const extra = await db.prepare(
      `SELECT ${field} FROM muscles WHERE id NOT IN (${placeholders}) AND ${field} NOT IN (${chosen.map(() => '?').join(',')}) ORDER BY RANDOM() LIMIT ?`
    ).bind(...excludeIds, ...chosen, needed).all();
    chosen.push(...extra.results.map(r => r[field]));
  }

  return chosen.slice(0, count);
}

// --- Route handlers ---

// GET /api/quiz/:date
async function handleGetQuiz(db, dateStr) {
  const questionIds = await getOrCreateDailyQuiz(db, dateStr);

  const placeholders = questionIds.map(() => '?').join(',');
  const muscles = await db.prepare(
    `SELECT id, name_en, origo_la, region FROM muscles WHERE id IN (${placeholders})`
  ).bind(...questionIds).all();

  const muscleMap = {};
  for (const m of muscles.results) muscleMap[m.id] = m;

  const questions = [];
  for (const id of questionIds) {
    const muscle = muscleMap[id];
    if (!muscle) continue;

    const distractors = await getDistractors(db, muscle, 'origo_la', 3);
    const options = shuffleWithRng([muscle.origo_la, ...distractors], seededRandom(dateToSeed(dateStr + id)));

    questions.push({
      muscle_id: muscle.id,
      muscle_name: muscle.name_en,
      options,
    });
  }

  return json({ date: dateStr, questions });
}

// POST /api/quiz/:date/submit
async function handleSubmit(db, dateStr, body) {
  const { user_id, nickname, answers, time_seconds } = body;

  if (!user_id || !nickname || !Array.isArray(answers) || typeof time_seconds !== 'number') {
    return err('Missing required fields: user_id, nickname, answers, time_seconds');
  }

  if (answers.length !== 10) {
    return err('Must provide exactly 10 answers');
  }

  // Check duplicate submission
  const existing = await db.prepare('SELECT id FROM scores WHERE user_id = ? AND quiz_date = ?')
    .bind(user_id, dateStr).first();
  if (existing) {
    return err('Already submitted for this date', 409);
  }

  const questionIds = await getOrCreateDailyQuiz(db, dateStr);
  const placeholders = questionIds.map(() => '?').join(',');
  const muscles = await db.prepare(
    `SELECT id, origo_la FROM muscles WHERE id IN (${placeholders})`
  ).bind(...questionIds).all();

  const muscleMap = {};
  for (const m of muscles.results) muscleMap[m.id] = m;

  // answers = [{ muscle_id, selected_option }]
  let correctCount = 0;
  const results = [];
  for (let i = 0; i < questionIds.length; i++) {
    const id = questionIds[i];
    const muscle = muscleMap[id];
    const answer = answers[i];
    const isCorrect = answer && muscle && answer.selected_option === muscle.origo_la;
    if (isCorrect) correctCount++;
    results.push({
      muscle_id: id,
      correct_answer: muscle ? muscle.origo_la : null,
      selected_option: answer ? answer.selected_option : null,
      is_correct: isCorrect,
    });
  }

  // Score calculation
  const baseScore = correctCount * 1000;
  const timePenalty = time_seconds * 10;
  const score = Math.max(0, baseScore - timePenalty);

  // Streak calculation
  const streak = await calculateStreak(db, user_id, dateStr);

  await db.prepare(
    'INSERT INTO scores (user_id, nickname, quiz_date, score, time_seconds, correct_count, streak, submitted_at) VALUES (?,?,?,?,?,?,?,?)'
  ).bind(user_id, nickname, dateStr, score, time_seconds, correctCount, streak, new Date().toISOString()).run();

  // Rank for this day
  const rankRow = await db.prepare(
    'SELECT COUNT(*) as better FROM scores WHERE quiz_date = ? AND score > ?'
  ).bind(dateStr, score).first();
  const rank = (rankRow ? rankRow.better : 0) + 1;

  return json({ score, correct_count: correctCount, time_seconds, rank, streak, results });
}

async function calculateStreak(db, userId, dateStr) {
  // Get all distinct dates this user has submitted, ordered desc
  const rows = await db.prepare(
    'SELECT DISTINCT quiz_date FROM scores WHERE user_id = ? ORDER BY quiz_date DESC'
  ).bind(userId).all();

  const dates = rows.results.map(r => r.quiz_date);

  // Check if dateStr is today/new; streak = consecutive days ending at dateStr (or yesterday)
  let streak = 1; // this submission counts
  let prev = new Date(dateStr);
  for (const d of dates) {
    if (d === dateStr) continue;
    prev.setUTCDate(prev.getUTCDate() - 1);
    const expected = prev.toISOString().slice(0, 10);
    if (d === expected) {
      streak++;
    } else {
      break;
    }
  }
  return streak;
}

// GET /api/leaderboard/daily/:date
async function handleDailyLeaderboard(db, dateStr) {
  const rows = await db.prepare(
    `SELECT nickname, score, time_seconds, correct_count, streak
     FROM scores WHERE quiz_date = ?
     ORDER BY score DESC, time_seconds ASC
     LIMIT 10`
  ).bind(dateStr).all();

  return json({ date: dateStr, leaderboard: rows.results });
}

// GET /api/leaderboard/alltime
async function handleAlltimeLeaderboard(db) {
  const rows = await db.prepare(
    `SELECT nickname, score, time_seconds, correct_count, quiz_date
     FROM scores
     ORDER BY score DESC, time_seconds ASC
     LIMIT 10`
  ).all();

  return json({ leaderboard: rows.results });
}

// GET /api/user/:user_id/streak
async function handleStreak(db, userId) {
  const rows = await db.prepare(
    'SELECT DISTINCT quiz_date FROM scores WHERE user_id = ? ORDER BY quiz_date DESC'
  ).bind(userId).all();

  const dates = rows.results.map(r => r.quiz_date);
  if (dates.length === 0) return json({ streak: 0 });

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);

  // Streak must start from today or yesterday
  if (dates[0] !== today && dates[0] !== yesterday) {
    return json({ streak: 0 });
  }

  let streak = 0;
  let prev = new Date(dates[0]);
  for (const d of dates) {
    const expected = prev.toISOString().slice(0, 10);
    if (d === expected) {
      streak++;
      prev.setUTCDate(prev.getUTCDate() - 1);
    } else {
      break;
    }
  }

  return json({ streak, last_played: dates[0] });
}

// --- Main fetch handler ---
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;
    const method = request.method;

    // CORS preflight
    if (method === 'OPTIONS') {
      return new Response(null, { headers: CORS_HEADERS });
    }

    const db = env.DB;

    // Route matching
    const quizMatch = path.match(/^\/api\/quiz\/([^/]+)$/);
    const submitMatch = path.match(/^\/api\/quiz\/([^/]+)\/submit$/);
    const dailyLbMatch = path.match(/^\/api\/leaderboard\/daily\/([^/]+)$/);
    const alltimeLbMatch = path.match(/^\/api\/leaderboard\/alltime$/);
    const streakMatch = path.match(/^\/api\/user\/([^/]+)\/streak$/);

    try {
      if (quizMatch && method === 'GET') {
        return await handleGetQuiz(db, quizMatch[1]);
      }
      if (submitMatch && method === 'POST') {
        const body = await request.json();
        return await handleSubmit(db, submitMatch[1], body);
      }
      if (dailyLbMatch && method === 'GET') {
        return await handleDailyLeaderboard(db, dailyLbMatch[1]);
      }
      if (alltimeLbMatch && method === 'GET') {
        return await handleAlltimeLeaderboard(db);
      }
      if (streakMatch && method === 'GET') {
        return await handleStreak(db, streakMatch[1]);
      }

      return err('Not found', 404);
    } catch (e) {
      console.error(e);
      return err('Internal server error', 500);
    }
  },
};
