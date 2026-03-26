import React, { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchQuiz, submitQuiz } from '../utils/api';
import { todayUTC } from '../utils/cookie';
import QuestionCard from '../components/QuestionCard';
import ProgressBar from '../components/ProgressBar';
import Timer from '../components/Timer';
import ResultScreen from '../components/ResultScreen';
import styles from './QuizPage.module.css';

export default function QuizPage({ user }) {
  const { date } = useParams();
  const navigate = useNavigate();
  const resolvedDate = date === 'today' ? todayUTC() : date;

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [timerRunning, setTimerRunning] = useState(false);
  const [elapsedSecs, setElapsedSecs] = useState(0);

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const answeredRef = useRef(false);

  useEffect(() => {
    if (!user) return;
    setLoading(true);
    fetchQuiz(resolvedDate)
      .then(data => {
        setQuiz(data);
        setTimerRunning(true);
      })
      .catch(e => setError(e.message))
      .finally(() => setLoading(false));
  }, [resolvedDate, user]);

  async function handleAnswer(option) {
    if (answeredRef.current) return;
    answeredRef.current = true;

    const newAnswers = [...answers, { muscle_id: quiz.questions[currentQ].muscle_id, selected_option: option }];
    setAnswers(newAnswers);

    // Small delay to show selection before moving
    await new Promise(r => setTimeout(r, 420));
    answeredRef.current = false;

    if (currentQ + 1 < quiz.questions.length) {
      setCurrentQ(q => q + 1);
    } else {
      // Last question — submit
      setTimerRunning(false);
      setSubmitting(true);
      try {
        const res = await submitQuiz(resolvedDate, {
          user_id: user.user_id,
          nickname: user.nickname,
          answers: newAnswers,
          time_seconds: elapsedSecs,
        });
        setResult(res);
      } catch (e) {
        setError(e.message);
      } finally {
        setSubmitting(false);
      }
    }
  }

  if (!user) {
    return <div className={styles.center}><p>Please set a nickname to play.</p></div>;
  }

  if (loading) {
    return (
      <div className={styles.center}>
        <div className={styles.spinner} />
        <p>Loading quiz…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.center}>
        <p className={styles.errMsg}>{error}</p>
        <button className="btn btn-ghost" onClick={() => navigate('/')}>Go Home</button>
      </div>
    );
  }

  if (submitting) {
    return (
      <div className={styles.center}>
        <div className={styles.spinner} />
        <p>Submitting…</p>
      </div>
    );
  }

  return (
    <main className={styles.main}>
      <div className="container">
        <div className={styles.header}>
          <div className={styles.dateLabel}>{resolvedDate}</div>
          <Timer running={timerRunning} onTick={setElapsedSecs} />
        </div>

        <div className={styles.progress}>
          <ProgressBar current={result ? 10 : currentQ} total={10} />
        </div>

        {result ? (
          <ResultScreen date={resolvedDate} result={result} />
        ) : (
          quiz && (
            <QuestionCard
              key={currentQ}
              question={quiz.questions[currentQ]}
              onAnswer={handleAnswer}
              disabled={submitting}
            />
          )
        )}
      </div>
    </main>
  );
}
