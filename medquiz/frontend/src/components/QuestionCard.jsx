import React, { useState } from 'react';
import styles from './QuestionCard.module.css';

export default function QuestionCard({ question, onAnswer, disabled }) {
  const [selected, setSelected] = useState(null);

  function handleSelect(option) {
    if (disabled || selected) return;
    setSelected(option);
    onAnswer(option);
  }

  return (
    <div className={`card ${styles.card} fade-in`}>
      <p className={styles.prompt}>What is the Latin <em>origin</em> (Origo) of:</p>
      <h2 className={styles.muscleName}>{question.muscle_name}</h2>
      <div className={styles.options}>
        {question.options.map((opt, i) => (
          <button
            key={i}
            className={`${styles.option} ${selected === opt ? styles.selected : ''}`}
            onClick={() => handleSelect(opt)}
            disabled={disabled || !!selected}
          >
            <span className={styles.letter}>{String.fromCharCode(65 + i)}</span>
            <span className={styles.text}>{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
