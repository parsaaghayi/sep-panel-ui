import React from "react";
import "./style.css";

export type ProgressIndicatorPropsType = {
  count: number;
  activeStep: number;
  size?: "small" | "large";
  spacing?: "compact" | "cozy" | "default";
  appearance?: "default" | "primary" | "inverted" | "help";
  onStepChange?: (step: number) => void;
  previousLabel?: string;
  nextLabel?: string;
  formatStep?: (step: number, count: number) => string;
  direction?: "rtl" | "ltr";
  className?: string;
};

const defaultFormat = (step: number, count: number) => `مرحلهٔ ${step} از ${count}`;

const ProgressIndicator: React.FC<ProgressIndicatorPropsType> = ({
  count,
  activeStep,
  size = "small",
  spacing = "default",
  appearance = "default",
  onStepChange,
  previousLabel = "قبلی",
  nextLabel = "بعدی",
  formatStep = defaultFormat,
  direction,
  className,
}) => {
  const total = Number.isFinite(count) ? Math.floor(count) : 0;
  if (total < 1) return null;
  const current = Number.isFinite(activeStep)
    ? Math.min(total - 1, Math.max(0, Math.floor(activeStep)))
    : 0;

  return (
    <div
      className={`progressIndicator ${className ?? ""}`.trim()}
      data-size={size}
      data-spacing={spacing}
      data-appearance={appearance}
      dir={direction}
    >
      {onStepChange ? (
        <button
          type="button"
          className="progressIndicator-button"
          disabled={current === 0}
          onClick={() => onStepChange(current - 1)}
        >
          {previousLabel}
        </button>
      ) : null}
      <div
        className="progressIndicator-dots"
        role="img"
        aria-live="polite"
        aria-label={formatStep(current + 1, total)}
      >
        {Array.from({ length: total }, (_, index) => (
          <span
            key={index}
            aria-hidden="true"
            className="progressIndicator-dot"
            data-current={index === current}
          />
        ))}
      </div>
      {onStepChange ? (
        <button
          type="button"
          className="progressIndicator-button"
          disabled={current === total - 1}
          onClick={() => onStepChange(current + 1)}
        >
          {nextLabel}
        </button>
      ) : null}
    </div>
  );
};

export default ProgressIndicator;
