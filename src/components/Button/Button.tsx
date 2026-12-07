import React from "react";
import "./style.css";

import loadingIcon from "./../../images/loading.svg";
import more from "./../../images/more.svg";

export type ButtonPropsType = {
  label: string;
  type?: "submit" | "reset" | "button";
  colorType?:
    "base" | "primary" | "secondary" | "warning" | "danger" | "link" | "subtle" | "subtleLink";
  fistIconSrc?: string;
  lastIconSrc?: string;
  className?: string;
  disabled?: boolean;
  /** Shows a spinner, blocks clicks and marks the button as busy. */
  loading?: boolean;
  hasMore?: boolean;
  onClick?: () => void;
};

const Button: React.FC<ButtonPropsType> = ({
  label,
  type,
  colorType,
  fistIconSrc,
  lastIconSrc,
  className,
  disabled = false,
  loading = false,
  hasMore,
  onClick,
}) => {
  const isDisabled = disabled || loading;

  return (
    <button
      className={`button ${colorType ? colorType : "base"} ${className ? className : ""} ${disabled ? "disabled" : ""}`}
      disabled={isDisabled}
      type={type ? type : "button"}
      aria-busy={loading || undefined}
      onClick={() => {
        if (isDisabled) return;
        onClick?.();
      }}
    >
      {loading ? (
        <>
          <img src={loadingIcon} width={24} height={24} alt="" aria-hidden="true" />
          <span className="button-srOnly">{label}</span>
        </>
      ) : (
        <>
          {hasMore ? (
            <>
              <img src={more} width={24} height={24} alt="" aria-hidden="true" />
              <span className="button-srOnly">{label}</span>
            </>
          ) : (
            <>
              {fistIconSrc && (
                <img src={fistIconSrc} className="first-icon" alt="" aria-hidden="true" />
              )}
              {label}
              {lastIconSrc && (
                <img src={lastIconSrc} className="last-icon" alt="" aria-hidden="true" />
              )}
            </>
          )}
        </>
      )}
    </button>
  );
};

export default Button;
