import React from "react";
import "./style.css";

type ProgressTrackerPropsType = {
  direction: "ltr" | "rtl";
  stepTitles: string[];
  activeStep: number;
};

const ProgressTracker: React.FC<ProgressTrackerPropsType> = ({
  direction,
  stepTitles,
  activeStep = 1,
}) => {
  const total = stepTitles.length;
  const clamped = Math.min(Math.max(activeStep, 0), Math.max(0, total - 1));

  return (
    <ol
      className="progressTracker-container"
      style={{ direction }}
      aria-label="Progress"
    >
      {stepTitles.map((stepTitle, index) => {
        const isDone = index < clamped;
        const isActive = index === clamped;
        const isLast = index === total - 1;
        return (
          <li
            className={`progressTracker-step ${isActive ? "active" : ""} ${
              isDone ? "done" : ""
            }`.trim()}
            key={`${stepTitle}-${index}`}
            aria-current={isActive ? "step" : undefined}
          >
            {!isLast ? (
              <span
                className={`progressTracker-track ${isDone ? "done" : ""}`}
                aria-hidden="true"
              />
            ) : null}
            <span className="progressTracker-stepCircle" aria-hidden="true">
              {isDone ? <span className="progressTracker-check">✓</span> : null}
            </span>
            <span className="progressTracker-stepTitle">{stepTitle}</span>
          </li>
        );
      })}
    </ol>
  );
};

export default ProgressTracker;
