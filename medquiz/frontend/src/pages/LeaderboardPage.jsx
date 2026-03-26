import React, { useEffect, useState } from 'react';
import { fetchDailyLeaderboard, fetchAlltimeLeaderboard } from '../utils/api';
import { todayUTC } from '../utils/cookie';
import styles from './LeaderboardPage.module.css';

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function LeaderboardTable({ rows, showDate }) {
  if (!rows || rows.length === 0) {
    return <p className={styles.empty}>No scores yet — be the first!</p>;
  }
  return (
    <table className={styles.table}>
      <thead>
        <tr>
          <th>#</th>
          <th>Nickname</th>
          {showDate && <th>Date</th>}
          <th>Score</th>
          <th>Time</th>
          <th>Correct</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={i < 3 ? styles[`top${i + 1}`] : ''}>
            <td className={styles.rank}>
              {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
            </td>
            <td className={styles.nick}>{row.nickname}</td>
            {showDate && <td className={styles.date}>{row.quiz_date}</td>}
            <td className={styles.score}>{row.score.toLocaleString()}</td>
            <td className={styles.time}>{formatTime(row.time_seconds)}</td>
            <td className={styles.correct}>{row.correct_count}/10</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function LeaderboardPage() {
  const [tab, setTab] = useState('daily');
  const [dailyDate, setDailyDate] = useState(todayUTC());
  const [dailyRows, setDailyRows] = useState(null);
  const [alltimeRows, setAlltimeRows] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (tab === 'daily') {
      setLoading(true);
      setError(null);
      fetchDailyLeaderboard(dailyDate)
        .then(d => setDailyRows(d.leaderboard))
        .catch(e => setError(e.message))
        .finally(() => setLoading(false));
    } else {
      setLoading(true);
      setError(null);
      fetchAlltimeLeaderboard()
        .then(d => setAlltimeRows(d.leaderboard))
        .catch(e => setError(e.message))
        .finally(() => setLoading(false));
    }
  }, [tab, dailyDate]);

  return (
    <main className={styles.main}>
      <div className="container">
        <h1 className={styles.title}>Leaderboard</h1>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'daily' ? styles.active : ''}`}
            onClick={() => setTab('daily')}
          >
            Daily
          </button>
          <button
            className={`${styles.tab} ${tab === 'alltime' ? styles.active : ''}`}
            onClick={() => setTab('alltime')}
          >
            All-Time
          </button>
        </div>

        {tab === 'daily' && (
          <div className={styles.dateSelect}>
            <label className={styles.dateLabel}>Date:</label>
            <input
              type="date"
              className={styles.dateInput}
              value={dailyDate}
              max={todayUTC()}
              onChange={e => setDailyDate(e.target.value)}
            />
          </div>
        )}

        <div className={`card ${styles.tableCard}`}>
          {loading && (
            <div className={styles.loading}>
              <div className={styles.spinner} />
            </div>
          )}
          {error && <p className={styles.error}>{error}</p>}
          {!loading && !error && (
            <LeaderboardTable
              rows={tab === 'daily' ? dailyRows : alltimeRows}
              showDate={tab === 'alltime'}
            />
          )}
        </div>
      </div>
    </main>
  );
}
