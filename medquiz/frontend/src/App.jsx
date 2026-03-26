import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, NavLink } from 'react-router-dom';
import NicknameModal from './components/NicknameModal';
import QuizPage from './pages/QuizPage';
import ArchivePage from './pages/ArchivePage';
import LeaderboardPage from './pages/LeaderboardPage';
import { getUser } from './utils/cookie';

function Nav() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('medquiz-theme') || 'light'
  );

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('medquiz-theme', theme);
  }, [theme]);

  function toggleTheme() {
    setTheme(t => t === 'light' ? 'dark' : 'light');
  }

  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="nav-logo">MedQuiz</div>
        <ul className="nav-links">
          <li><NavLink to="/" end>Play</NavLink></li>
          <li><NavLink to="/archive">Archive</NavLink></li>
          <li><NavLink to="/leaderboard">Leaderboard</NavLink></li>
          <li>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
              {theme === 'light' ? '☽' : '○'}
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default function App() {
  const [user, setUser] = useState(getUser());

  return (
    <>
      {!user && <NicknameModal onSave={setUser} />}
      <Nav />
      <Routes>
        <Route path="/" element={<Navigate to={`/quiz/today`} replace />} />
        <Route path="/quiz/:date" element={<QuizPage user={user} />} />
        <Route path="/archive" element={<ArchivePage />} />
        <Route path="/leaderboard" element={<LeaderboardPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
