import whale from "../assets/whale.svg";
import style from "../styles/header.module.css";

const appTitle = "Quiz Master";

export default function AppHeader() {
  return (
    <div className={style.header}>
      <img src={whale} className={style.logo} />
      <h1 className={style.title}> {appTitle} </h1>
    </div>
  );
}
