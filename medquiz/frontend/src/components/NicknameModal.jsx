import React, { useState } from 'react';
import { saveUser, generateUserId } from '../utils/cookie';
import styles from './NicknameModal.module.css';

export default function NicknameModal({ onSave }) {
  const [nickname, setNickname] = useState('');
  const [error, setError] = useState('');

  function validate(val) {
    if (!val) return 'Nickname is required';
    if (val.length < 3) return 'At least 3 characters';
    if (val.length > 20) return 'At most 20 characters';
    if (!/^[a-zA-Z0-9_]+$/.test(val)) return 'Only letters, numbers, underscores';
    return '';
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = nickname.trim();
    const err = validate(trimmed);
    if (err) { setError(err); return; }
    const user = saveUser(trimmed, generateUserId());
    onSave(user);
  }

  return (
    <div className={styles.overlay}>
      <div className={`card ${styles.modal} slide-in`}>
        <h2 className={styles.title}>Welcome to <span>MedQuiz</span></h2>
        <p className={styles.subtitle}>Daily anatomy quiz for medical students</p>
        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>Choose a nickname</label>
          <input
            className={styles.input}
            type="text"
            value={nickname}
            onChange={e => { setNickname(e.target.value); setError(''); }}
            placeholder="e.g. AnatomyAce"
            maxLength={20}
            autoFocus
          />
          {error && <p className={styles.error}>{error}</p>}
          <button type="submit" className={`btn btn-primary ${styles.submit}`}>
            Start Playing
          </button>
        </form>
        <p className={styles.hint}>No account needed — just a nickname for the leaderboard</p>
      </div>
    </div>
  );
}
