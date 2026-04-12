import { useEffect, useState } from "react";
import styles from "../styles/questionCard.module.css";
import type { questionSchema } from "./Quiz";
import classNames from "classnames";

interface questionCardProps {
  question?: questionSchema;
  selectedAnswer: number | null;
  correctAnswer: number;
  handleAnswerClick: (index: number) => void;
  handleTimerEnd: () => void;
}

interface timerProps {
  handleTimerEnd: () => void;
  question: questionSchema | undefined;
  selectedAnswer: number | null;
}

const Timer = ({ handleTimerEnd, question, selectedAnswer }: timerProps) => {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setSeconds(0);
    const interval = setInterval(() => {
      setSeconds((s) => {
        if (selectedAnswer == null) {
          if (s + 1 >= 60) {
            handleTimerEnd();
            return 0;
          }
          return s + 1;
        }
        return 0;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [question, handleTimerEnd, selectedAnswer]);

  return (
    <div
      className={`${styles.timer} ${selectedAnswer != null && styles.stopped}`}
    >{`00:${seconds < 10 ? `0${seconds}` : seconds}`}</div>
  );
};

export default function QuestionCard({
  question,
  selectedAnswer,
  correctAnswer,
  handleAnswerClick,
  handleTimerEnd,
}: questionCardProps) {
  return (
    <div className={styles.questionCard}>
      <Timer
        handleTimerEnd={handleTimerEnd}
        question={question}
        selectedAnswer={selectedAnswer}
      />
      <h1> {question?.text} </h1>
      <div className={styles.answersContainer}>
        {question?.answers.map((answer, i) => {
          const className =
            selectedAnswer != null &&
            classNames({
              [`${styles.correctAnswer}`]: i === correctAnswer,
              [`${styles.incorrectAnswer}`]:
                i === selectedAnswer && i != correctAnswer,
              [`${styles.unSelectedAnswer}`]:
                i != selectedAnswer && i != correctAnswer,
            });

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
