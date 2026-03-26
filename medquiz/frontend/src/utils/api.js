const BASE = import.meta.env.VITE_API_BASE || '/api';

export async function fetchQuiz(date) {
  const res = await fetch(`${BASE}/quiz/${date}`);
  if (!res.ok) throw new Error('Failed to fetch quiz');
  return res.json();
}

export async function submitQuiz(date, payload) {
  const res = await fetch(`${BASE}/quiz/${date}/submit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data.error || 'Submission failed');
  }
  return res.json();
}

export async function fetchDailyLeaderboard(date) {
  const res = await fetch(`${BASE}/leaderboard/daily/${date}`);
  if (!res.ok) throw new Error('Failed to fetch leaderboard');
  return res.json();
}

export async function fetchAlltimeLeaderboard() {
  const res = await fetch(`${BASE}/leaderboard/alltime`);
  if (!res.ok) throw new Error('Failed to fetch leaderboard');
  return res.json();
}

export async function fetchStreak(userId) {
  const res = await fetch(`${BASE}/user/${userId}/streak`);
  if (!res.ok) return { streak: 0 };
  return res.json();
}
