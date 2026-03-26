import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { todayUTC } from '../utils/cookie';
import styles from './ArchivePage.module.css';

const MONTH_NAMES = ['January','February','March','April','May','June',
                     'July','August','September','October','November','December'];
const DAY_NAMES = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

function buildCalendar(year, month) {
  const firstDay = new Date(Date.UTC(year, month, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();
  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  return cells;
}

export default function ArchivePage() {
  const today = todayUTC();
  const todayDate = new Date(today);
  const [year, setYear] = useState(todayDate.getUTCFullYear());
  const [month, setMonth] = useState(todayDate.getUTCMonth());
  const navigate = useNavigate();

  const cells = buildCalendar(year, month);

  function toDateStr(day) {
    return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  }

  function isPast(day) {
    return toDateStr(day) <= today;
  }

  function isToday(day) {
    return toDateStr(day) === today;
  }

  function prevMonth() {
    if (month === 0) { setYear(y => y - 1); setMonth(11); }
    else setMonth(m => m - 1);
  }

  function nextMonth() {
    const nextIsAfterToday = year > todayDate.getUTCFullYear() ||
      (year === todayDate.getUTCFullYear() && month >= todayDate.getUTCMonth());
    if (nextIsAfterToday) return;
    if (month === 11) { setYear(y => y + 1); setMonth(0); }
    else setMonth(m => m + 1);
  }

  return (
    <main className={styles.main}>
      <div className="container">
        <h1 className={styles.title}>Archive</h1>
        <p className={styles.subtitle}>Play any past quiz</p>

        <div className={`card ${styles.calendar}`}>
          <div className={styles.calHeader}>
            <button className={`btn btn-ghost ${styles.navBtn}`} onClick={prevMonth}>‹</button>
            <span className={styles.monthLabel}>{MONTH_NAMES[month]} {year}</span>
            <button className={`btn btn-ghost ${styles.navBtn}`} onClick={nextMonth}>›</button>
          </div>

          <div className={styles.dayNames}>
            {DAY_NAMES.map(d => <div key={d} className={styles.dayName}>{d}</div>)}
          </div>

          <div className={styles.grid}>
            {cells.map((day, i) => {
              if (!day) return <div key={i} className={styles.empty} />;
              const available = isPast(day);
              const today_ = isToday(day);
              return (
                <button
                  key={i}
                  className={`${styles.day} ${available ? styles.available : styles.future} ${today_ ? styles.today : ''}`}
                  onClick={() => available && navigate(`/quiz/${toDateStr(day)}`)}
                  disabled={!available}
                >
                  {day}
                  {today_ && <span className={styles.todayDot} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
