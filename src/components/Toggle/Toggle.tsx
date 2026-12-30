import React from "react";
import "./style.css";
import cross from "./../../images/cross.svg";
import check from "./../../images/check.svg";
import dot from "./../../images/dot.svg";

export type ToggleProps = {
  status: boolean;
  disabled?: boolean;
  /** Called without arguments on activation. The parent must update status; disabled suppresses it. */
  onChange: () => void;
  /** Status text shown after the switch (logical end) while active. */
  activeText?: string;
  /** Status text shown after the switch (logical end) while inactive. */
  inactiveText?: string;
  /** Accessible name of the switch (role="switch"). */
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
};

const Toggle = React.forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      status,
      disabled = false,
      onChange,
      activeText,
      inactiveText,
      "aria-label": ariaLabel,
      "aria-labelledby": ariaLabelledBy,
      "aria-describedby": ariaDescribedBy,
    },
    ref,
  ) => {
    function handleClick() {
      if (!disabled) {
        onChange();
      }
    }

    const statusText = status ? activeText : inactiveText;

    return (
      <div className="toggle-container">
        <button
          ref={ref}
          type="button"
          className={`toggle-body ${status ? "active" : "not-active"} ${disabled ? "disable" : ""}`}
          role="switch"
          aria-checked={status}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          disabled={disabled}
          onClick={handleClick}
        >
          {status ? (
            <img src={check} alt="" aria-hidden="true" />
          ) : (
            <img src={cross} alt="" aria-hidden="true" />
          )}
          <img src={dot} alt="" aria-hidden="true" />
        </button>
        {statusText ? (
          <span
            className={`toggle-text ${status ? "active" : "not-active"} ${disabled ? "disable" : ""}`}
            onClick={handleClick}
          >
            {statusText}
          </span>
        ) : null}
      </div>
    );
  },
);

Toggle.displayName = "Toggle";

export default Toggle;
