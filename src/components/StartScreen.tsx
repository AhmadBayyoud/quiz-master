import { useContext } from "react";
import arrow from "../assets/arrow-right.svg";
import styles from "../styles/startScreen.module.css";
import Button from "./AppButton";
import { pageContext } from "../context/PageContext";

export default function StartScreen() {
  const context = useContext(pageContext);

  if (!context)
    throw new Error("StartScreen must be used within a PageContextProvider");

  const handleButtonClick = () => {
    context.setHasStarted(true);
  };

  return (
    <div className={styles.mainContainer}>
      <div className={styles.btnContainer}>
        <Button
          type="primary"
          icon={arrow}
          label="Start Quiz"
          onClick={handleButtonClick}
        />
      </div>
    </div>
  );
}
