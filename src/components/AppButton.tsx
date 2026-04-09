/* eslint-disable @typescript-eslint/no-explicit-any */
import styles from "../styles/button.module.css";

interface StartButtonProps {
  type: string;
  icon?: string;
  label?: string;
  disabled?: boolean;
  onClick?: (...args: any) => any;
}

export default function Button({
  type,
  icon,
  label,
  disabled,
  onClick,
}: StartButtonProps) {
  const buttonIcon = icon && <img className={styles.icon} src={icon} />;
  return (
    <button className={styles[type]} onClick={onClick} disabled={disabled}>
      <span>{label}</span>
      {buttonIcon}
    </button>
  );
}
