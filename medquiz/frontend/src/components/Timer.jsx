import React, { useEffect, useRef, useState } from 'react';
import styles from './Timer.module.css';

export default function Timer({ running, onTick }) {
  const [elapsed, setElapsed] = useState(0);
  const intervalRef = useRef(null);
  const startRef = useRef(null);

  useEffect(() => {
    if (running) {
      startRef.current = Date.now() - elapsed * 1000;
      intervalRef.current = setInterval(() => {
        const secs = Math.floor((Date.now() - startRef.current) / 1000);
        setElapsed(secs);
        if (onTick) onTick(secs);
      }, 500);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [running]);

  const mins = Math.floor(elapsed / 60).toString().padStart(1, '0');
  const secs = (elapsed % 60).toString().padStart(2, '0');

  return (
    <div className={styles.timer}>
      {mins}:{secs}
    </div>
  );
}
