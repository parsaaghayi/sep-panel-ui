import React from "react";
import "./style.css";

import loadingIcon from "./../../images/loading.svg";
import more from "./../../images/more.svg";

export type ButtonPropsType = {
  label: string;
  type?: "submit" | "reset" | "button";
  colorType?:
    "base" | "primary" | "secondary" | "warning" | "danger" | "link" | "subtle" | "subtleLink";
  /** @deprecated Use firstIconSrc instead. */
  fistIconSrc?: string;
  /** Leading icon; takes precedence over the legacy fistIconSrc alias. */
  firstIconSrc?: string;
  lastIconSrc?: string;
  className?: string;
  disabled?: boolean;
  /** Shows a spinner, blocks clicks and marks the button as busy. */
  loading?: boolean;
  hasMore?: boolean;
  /** Called without arguments on activation; suppressed while disabled or loading. */
  onClick?: () => void;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonPropsType>(({
  label,
  type,
  colorType,
  fistIconSrc,
  firstIconSrc,
  lastIconSrc,
  className,
  disabled = false,
  loading = false,
  hasMore,
  onClick,
}, ref) => {
  const isDisabled = disabled || loading;
  const leadingIconSrc = firstIconSrc ?? fistIconSrc;

  return (
    <button
      ref={ref}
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
              {leadingIconSrc && (
                <img src={leadingIconSrc} className="first-icon" alt="" aria-hidden="true" />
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
});

Button.displayName = "Button";

export default Button;
