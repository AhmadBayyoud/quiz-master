import { useContext } from "react";
import Quiz from "../components/Quiz";
import StartScreen from "../components/StartScreen";
import { pageContext } from "../context/PageContext";

export default function MainPage() {
  const context = useContext(pageContext);
  return (
    <>
      {context?.currentPage === 0 ? (
        <StartScreen />
      ) : context?.currentPage === 1 ? (
        <Quiz />
      ) : (
        ""
      )}
    </>
  );
}
