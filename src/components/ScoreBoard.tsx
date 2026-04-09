import styles from "../styles/scoreBoard.module.css";
import Button from "./AppButton";
import retryIcon from "../assets/retry.svg";

interface ScoreBoardProps {
  score: number;
  totalQuestions: number;
  handleHomeClick: () => void
  handleRetryClick: () => void
}

export default function ScoreBoard({ score, totalQuestions, handleRetryClick, handleHomeClick }: ScoreBoardProps) {
  const scoreState = score < totalQuestions / 2 ? "Failed" : "Passed";
  const message =
    score < totalQuestions / 2 ? "Ooops :(" : "Congratulations!!!";

  return (
    <>
      <div className={styles.overlay}></div>
      <div className={styles.scoreBoard}>
        <div className={styles.message}>
          <h1> {message} </h1>
          <h2> {`You Have ${scoreState}`} </h2>
        </div>
        <p>{`You Scored ${score} out of ${totalQuestions}`}</p>
        <div className={styles.actions}>
          <div className={styles.btnContainer}>
            <Button type="primary" label="Home" onClick={handleHomeClick} />
          </div>
          <div className={styles.btnContainer}>
            <Button
              type="secondary"
              label="Retry"
              icon={retryIcon}
              onClick={handleRetryClick}
            />
          </div>
        </div>
      </div>
    </>
  );
}
