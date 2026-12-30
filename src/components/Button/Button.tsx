import React from "react";
import "./style.css";

import loadingIcon from "./../../images/loading.svg";
import more from "./../../images/more.svg";

export type ButtonColorType =
  "base" | "primary" | "secondary" | "warning" | "danger" | "link" | "subtle" | "subtleLink";

export type ButtonSizeType = "sm" | "md" | "lg";

export type ButtonPropsType = {
  label: string;
  type?: "submit" | "reset" | "button";
  colorType?: ButtonColorType;
  /** Visual size (defaults to the historical 32px height). */
  size?: ButtonSizeType;
  /** @deprecated Use firstIconSrc instead. */
  fistIconSrc?: string;
  /** Leading icon; takes precedence over the legacy fistIconSrc alias. */
  firstIconSrc?: string;
  /** Leading icon node (avatar/icon) rendered before the label. */
  startIcon?: React.ReactNode;
  /** Trailing icon node rendered after the label. */
  endIcon?: React.ReactNode;
  lastIconSrc?: string;
  className?: string;
  disabled?: boolean;
  /** Shows a spinner, blocks clicks and marks the button as busy. */
  loading?: boolean;
  /** Show only the trailing more icon (label stays screen-reader only). */
  hasMore?: boolean;
  /** Icon-only mode: the label becomes the accessible name and is not shown. */
  iconOnly?: boolean;
  /** Called without arguments on activation; suppressed while disabled or loading. */
  onClick?: () => void;
};

const Button = React.forwardRef<HTMLButtonElement, ButtonPropsType>(({
  label,
  type,
  colorType,
  size = "md",
  fistIconSrc,
  firstIconSrc,
  startIcon,
  endIcon,
  lastIconSrc,
  className,
  disabled = false,
  loading = false,
  hasMore,
  iconOnly = false,
  onClick,
}, ref) => {
  const isDisabled = disabled || loading;
  const leadingIconSrc = firstIconSrc ?? fistIconSrc;
  const resolvedColor: ButtonColorType = colorType ?? "base";

  const renderStart = () => {
    if (startIcon !== undefined && startIcon !== null)
      return (
        <span className="button-startIcon" aria-hidden="true">
          {startIcon}
        </span>
      );
    if (leadingIconSrc)
      return <img src={leadingIconSrc} className="first-icon" alt="" aria-hidden="true" />;
    return null;
  };

  const renderEnd = () => {
    if (endIcon !== undefined && endIcon !== null)
      return (
        <span className="button-endIcon" aria-hidden="true">
          {endIcon}
        </span>
      );
    if (lastIconSrc)
      return <img src={lastIconSrc} className="last-icon" alt="" aria-hidden="true" />;
    return null;
  };

  return (
    <button
      ref={ref}
      data-color={resolvedColor}
      data-size={size}
      className={`button button-${size} ${resolvedColor} ${className ? className : ""} ${
        disabled ? "disabled" : ""
      } ${iconOnly ? "button-iconOnly" : ""}`}
      disabled={isDisabled}
      type={type ? type : "button"}
      aria-label={iconOnly || loading || hasMore ? label : undefined}
      aria-busy={loading || undefined}
      onClick={() => {
        if (isDisabled) return;
        onClick?.();
      }}
    >
      {loading ? (
        <>
          <span className="button-spinner" aria-hidden="true">
            <img src={loadingIcon} width={24} height={24} alt="" aria-hidden="true" />
          </span>
          <span className="button-srOnly">{label}</span>
        </>
      ) : (
        <>
          {hasMore ? (
            <>
              <img src={more} width={24} height={24} alt="" aria-hidden="true" />
              <span className="button-srOnly">{label}</span>
            </>
          ) : iconOnly ? (
            <>
              {renderStart()}
              {renderEnd()}
              <span className="button-srOnly">{label}</span>
            </>
          ) : (
            <>
              {renderStart()}
              {label}
              {renderEnd()}
            </>
          )}
        </>
      )}
    </button>
  );
});

Button.displayName = "Button";

export default Button;
