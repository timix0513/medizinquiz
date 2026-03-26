import React from 'react';
import styles from './ProgressBar.module.css';

export default function ProgressBar({ current, total }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.dots}>
        {Array.from({ length: total }, (_, i) => (
          <span
            key={i}
            className={`${styles.dot} ${i < current ? styles.filled : styles.empty}`}
          />
        ))}
      </div>
    </div>
  );
}
