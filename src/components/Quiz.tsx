import { useContext, useEffect, useState } from "react";
import QuestionCard from "./QuestionCard";
import Button from "./AppButton";
import styles from "../styles/quiz.module.css";
import { createPortal } from "react-dom";
import ScoreBoard from "./ScoreBoard";
import { pageContext } from "../context/PageContext";

export interface questionSchema {
  id: string;
  quizId: string;
  text: string;
  type: string;
  difficulty: string;
  explanation: string;
  answers: { id: string; text: string; isCorrect: boolean }[];
  category: string;
}

const url =
  "https://quizapi.io/api/v1/questions?quiz_id=cmnq7fxgl000aajutd7o8vy8a&include_answers=true";

const token = "qa_sk_c8ea05313c0a0ee35dd249a614755e805271fc26";

export default function Quiz() {
  const context = useContext(pageContext);
  const [questions, setQuestions] = useState<questionSchema[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);

  const quizReset = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowScore(false);
  };

  const nextQuestion = () => {
    if (!isLastQuestion) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowScore(true);
    }
    if (selectedAnswer === correctAnswer) setScore(score + 1);
    setSelectedAnswer(null);
  };

  const isAnswerSelected = selectedAnswer != null;
  const isLastQuestion = currentQuestion == questions.length - 1;
  const correctAnswer = questions[currentQuestion]?.answers?.indexOf(
    questions[currentQuestion]?.answers?.filter(
      (answer) => answer.isCorrect,
    )[0],
  );

  useEffect(() => {
    fetch(url, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((res) => {
        return res.json();
      })
      .then((data) => {
        setQuestions(data.data);
      });
  }, []);

  const handleNextClick = () => {
    nextQuestion();
  };

  const handleAnswerClick = (index: number) => {
    if (selectedAnswer === null) setSelectedAnswer(index);
  };

  const handleRetryClick = () => {
    quizReset();
  };

  const handleHomeClick = () => {
    context?.setHasStarted(false);
  };

  const handleTimerEnd = () => {
    nextQuestion();
  };

  return (
    <>
      <div className={styles.mainContainer}>
        {questions.length > 0 && (
          <QuestionCard
            question={questions[currentQuestion]}
            selectedAnswer={selectedAnswer}
            correctAnswer={correctAnswer}
            handleAnswerClick={handleAnswerClick}
            handleTimerEnd={handleTimerEnd}
            currentQuestion={currentQuestion}
          />
        )}
        <div className={styles.actions}>
          <div className={styles.btnContainer}>
            <Button
              type="primary"
              label={isLastQuestion ? "Done" : "Next"}
              onClick={handleNextClick}
              disabled={!isAnswerSelected}
            />
          </div>
        </div>
      </div>
      {showScore &&
        createPortal(
          <ScoreBoard
            score={score}
            totalQuestions={questions.length}
            handleRetryClick={handleRetryClick}
            handleHomeClick={handleHomeClick}
          />,
          document.body,
        )}
    </>
  );
}
