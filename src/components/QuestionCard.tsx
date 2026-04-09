import { useEffect, useState } from "react";
import styles from "../styles/questionCard.module.css";
import type { questionSchema } from "./Quiz";

interface questionCardProps {
  question?: questionSchema;
  selectedAnswer: number | null;
  correctAnswer: number;
  handleAnswerClick: (index: number) => void;
  handleTimerEnd: () => void;
  currentQuestion: number;
}

interface timerProps {
  handleTimerEnd: () => void;
  currentQuestion: number;
}

const Timer = ({ handleTimerEnd, currentQuestion }: timerProps) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSeconds(0);
  }, [currentQuestion]);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((s) => s+1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (seconds === 60) handleTimerEnd();
  }, [seconds, handleTimerEnd]);

  return (
    <div
      className={styles.timer}
    >{`00:${seconds < 10 ? `0${seconds}` : seconds}`}</div>
  );
};

export default function QuestionCard({
  question,
  selectedAnswer,
  correctAnswer,
  handleAnswerClick,
  handleTimerEnd,
  currentQuestion,
}: questionCardProps) {
  return (
    <div className={styles.questionCard}>
      <Timer handleTimerEnd={handleTimerEnd} currentQuestion={currentQuestion} />
      <h1> {question?.text} </h1>
      <div className={styles.answersContainer}>
        {question?.answers.map((answer, i) => {
          let className = "";
          if (selectedAnswer !== null && selectedAnswer === i) {
            className =
              i === correctAnswer
                ? styles["correctAnswer"]
                : styles["incorrectAnswer"];
          } else if (selectedAnswer !== null) {
            className =
              i === correctAnswer
                ? styles["correctAnswer"]
                : styles["unSelectedAnswer"];
          }

          return (
            <div
              key={answer.id}
              className={`${styles.answer}
              ${className}`}
              onClick={() => handleAnswerClick(i)}
            >
              <p> {answer.text} </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
