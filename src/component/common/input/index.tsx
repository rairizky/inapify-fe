"use client";

import React from "react";

import styles from "./input.module.scss";
import clsx from "clsx";

type TInputProps = {
  label?: string;
  error?: string;
} & React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, TInputProps>(
  ({ label, error, ...rest }, ref) => {
    return (
      <div className={styles.Input}>
        {/* label */}
        {label ? <label>{label}</label> : null}

        {/* input */}
        <div className={styles.InputField}>
          {/* form */}
          <input
            {...rest}
            ref={ref}
            className={clsx(styles.InputForm, error && styles.InputForm__Error)}
          />
        </div>

        {/* error */}
        {error ? <div className={styles.ErrorMessage}>{error}</div> : null}
      </div>
    );
  }
);

export default Input;
