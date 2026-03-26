import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './ResultScreen.module.css';

function formatTime(secs) {
  const m = Math.floor(secs / 60);
  const s = secs % 60;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

function buildShareText(date, results, score, timeSeconds) {
  const emojis = results.map(r => r.is_correct ? '🟩' : '🟥').join('');
  return `MedQuiz ${date}\n${emojis}\nScore: ${score.toLocaleString()} | Time: ${formatTime(timeSeconds)}\nmedquiz.com`;
}

function ordinal(n) {
  const s = ['th', 'st', 'nd', 'rd'];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export default function ResultScreen({ date, result }) {
  const { score, correct_count, time_seconds, rank, streak, results } = result;
  const [copied, setCopied] = useState(false);

  async function handleShare() {
    const text = buildShareText(date, results, score, time_seconds);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      alert(text);
    }
  }

  return (
    <div className={`${styles.container} fade-in`}>
      <div className={`card ${styles.card}`}>
        <div className={styles.header}>
          <div className={styles.scoreLabel}>Your Score</div>
          <div className={styles.score}>{score.toLocaleString()}</div>
          <div className={styles.subtitle}>{correct_count} of 10 correct · {formatTime(time_seconds)}</div>
        </div>

        <div className={styles.stats}>
          {streak > 1 && (
            <div className={styles.stat}>
              <span className={styles.statValue}>{streak}</span>
              <span className={styles.statLabel}>Day streak</span>
            </div>
          )}
        </div>
        <div className={styles.rank}><span className={styles.rankHighlight}>#{rank}</span> today</div>

        <div className={styles.emojiGrid}>
          {results.map((r, i) => (
            <span key={i} className={r.is_correct ? styles.correct : styles.wrong}>
              {r.is_correct ? '🟩' : '🟥'}
            </span>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={`btn btn-primary ${styles.shareBtn}`} onClick={handleShare}>
            {copied ? 'Copied!' : 'Share Result'}
          </button>
          <Link to="/leaderboard" className={`btn btn-ghost`}>
            View Leaderboard
          </Link>
        </div>
      </div>

      <div className={`card ${styles.breakdown}`}>
        <h3 className={styles.breakdownTitle}>Answer Breakdown</h3>
        {results.map((r, i) => (
          <div key={i} className={`${styles.row} ${r.is_correct ? styles.rowCorrect : styles.rowWrong}`}>
            <span className={styles.rowNum}>{i + 1}</span>
            <div className={styles.rowContent}>
              <div className={styles.rowSelected}>
                Your answer: <em>{r.selected_option || '—'}</em>
              </div>
              {!r.is_correct && (
                <div className={styles.rowAnswer}>
                  Correct: <em>{r.correct_answer}</em>
                </div>
              )}
            </div>
            <span className={styles.rowIcon}>{r.is_correct ? '✓' : '✗'}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
