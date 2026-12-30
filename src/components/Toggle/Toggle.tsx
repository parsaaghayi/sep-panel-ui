import React from "react";
import "./style.css";

// Figma-exported glyphs (ADS Components - RTL → Toggle): check/cross are
// 8×8, the knob dot is a Ø12 white circle (Ø16 in the large variant).
// Rendered inline with `currentColor` so the disabled icon can take the
// Figma disabled color (Neutral Light N70) instead of staying white.
const CheckIcon = () => (
  <svg className="toggle-icon" viewBox="0 0 8 8" fill="none" aria-hidden="true" focusable="false">
    <path
      d="M2.245 4.10733C2.18482 4.04333 2.1018 4.00567 2.014 4.00255C1.9262 3.99943 1.84072 4.03109 1.77615 4.09066C1.71157 4.15023 1.67312 4.23288 1.66916 4.32065C1.6652 4.40841 1.69605 4.49419 1.755 4.55933L2.959 5.86567C3.138 6.041 3.40467 6.041 3.57033 5.87567L3.69167 5.756C4.12984 5.32507 4.56751 4.89363 5.00467 4.46167L5.018 4.44833C5.42656 4.04569 5.83301 3.6409 6.23733 3.234C6.29776 3.17073 6.33089 3.08624 6.32958 2.99877C6.32827 2.91129 6.29262 2.82783 6.23032 2.7664C6.16802 2.70498 6.08406 2.67051 5.99657 2.67044C5.90909 2.67036 5.82507 2.70468 5.76267 2.766C5.36022 3.17078 4.95577 3.57356 4.54933 3.97433L4.536 3.98767C4.11709 4.40176 3.69765 4.81532 3.27767 5.22833L2.245 4.10733Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

const CrossIcon = () => (
  <svg className="toggle-icon" viewBox="0 0 8 8" fill="none" aria-hidden="true" focusable="false">
    <path
      d="M4.00001 3.52867L2.23568 1.76433C2.17281 1.70361 2.08861 1.67002 2.00121 1.67078C1.91381 1.67154 1.83021 1.70659 1.76841 1.76839C1.7066 1.8302 1.67155 1.9138 1.67079 2.0012C1.67003 2.0886 1.70363 2.1728 1.76435 2.23567L3.52868 4L1.76435 5.76433C1.70363 5.8272 1.67003 5.9114 1.67079 5.9988C1.67155 6.0862 1.7066 6.1698 1.76841 6.23161C1.83021 6.29341 1.91381 6.32847 2.00121 6.32923C2.08861 6.32998 2.17281 6.29639 2.23568 6.23567L4.00001 4.47133L5.76435 6.23567C5.82721 6.29639 5.91142 6.32998 5.99881 6.32923C6.08621 6.32847 6.16982 6.29341 6.23162 6.23161C6.29342 6.1698 6.32848 6.0862 6.32924 5.9988C6.33 5.9114 6.2964 5.8272 6.23568 5.76433L4.47135 4L6.23568 2.23567C6.26752 2.20492 6.29291 2.16814 6.31038 2.12747C6.32785 2.0868 6.33705 2.04306 6.33743 1.9988C6.33782 1.95454 6.32938 1.91065 6.31262 1.86968C6.29586 1.82872 6.27111 1.7915 6.23981 1.7602C6.20851 1.7289 6.1713 1.70415 6.13033 1.68739C6.08937 1.67063 6.04547 1.6622 6.00121 1.66258C5.95695 1.66297 5.91321 1.67216 5.87255 1.68963C5.83188 1.7071 5.7951 1.7325 5.76435 1.76433L4.00001 3.52867Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="1.5"
    />
  </svg>
);

const KnobIcon = () => (
  <svg className="toggle-knob" viewBox="0 0 12 12" aria-hidden="true" focusable="false">
    <circle cx="6" cy="6" r="6" fill="currentColor" />
  </svg>
);

export type ToggleProps = {
  status: boolean;
  disabled?: boolean;
  /**
   * Figma: track size. `default` = 32×16 (knob Ø12, start pad 6);
   * `large` = 38×20 (knob Ø16, start pad 8). Icon stays 8×8, end pad 2.
   */
  size?: "default" | "large";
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
      size = "default",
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
          className={`toggle-body size-${size} ${status ? "active" : "not-active"} ${disabled ? "disable" : ""}`}
          role="switch"
          aria-checked={status}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledBy}
          aria-describedby={ariaDescribedBy}
          disabled={disabled}
          onClick={handleClick}
        >
          {status ? <CheckIcon /> : <CrossIcon />}
          <KnobIcon />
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
