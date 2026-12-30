import React from "react";
import "./style.css";
import loadingIcon from "./../../images/loading.svg";

export type SpinnerSize = "sm" | "md" | "lg";
export type SpinnerColor = "primary" | "neutral" | "inherit" | "inverse" | "currentColor";

export type SpinnerPropsType = {
  size?: SpinnerSize;
  color?: SpinnerColor;
  className?: string;
  /**
   * Accessible label. When provided the spinner is announced as a live status;
   * when omitted it is purely decorative and hidden from assistive technology.
   */
  label?: string;
};

/**
 * Small, layout-stable loading indicator.
 *
 * Decorative by default so it can sit next to an already-labelled control
 * (Button, SelectInput). Pass `label` when it is the only loading signal.
 */
const Spinner: React.FC<SpinnerPropsType> = ({
  size = "md",
  color = "primary",
  className,
  label,
}) => {
  return (
    <span
      className={`spinner spinner-${size} spinner-${color} ${className ? className : ""}`.trim()}
      role={label ? "status" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      data-testid="spinner"
    >
      <img className="spinner-icon" src={loadingIcon} alt="" aria-hidden="true" />
    </span>
  );
};

export default Spinner;
