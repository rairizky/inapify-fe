"use client";

import styles from "./button.module.scss";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

const Button: React.FC<ButtonProps> = ({ children, ...rest }) => {
  return (
    <button {...rest} className={styles.Button}>
      {children}
    </button>
  );
};

export default Button;
