import { useContext } from "react";
import Quiz from "../components/Quiz";
import StartScreen from "../components/StartScreen";
import { pageContext } from "../context/PageContext";

export default function MainPage() {
  const context = useContext(pageContext);
  return <>{context?.hasStarted ? <Quiz /> : <StartScreen />}</>;
}
