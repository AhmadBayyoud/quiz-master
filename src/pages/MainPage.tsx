import { useContext } from "react";
import Quiz from "../components/Quiz";
import StartScreen from "../components/StartScreen";
import { pageContext } from "../context/PageContext";

export default function MainPage() {
  const context = useContext(pageContext);

  if (!context)
    throw new Error("MainPage must be used within a PageContextProvider");

  return <>{context.hasStarted ? <Quiz /> : <StartScreen />}</>;
}
