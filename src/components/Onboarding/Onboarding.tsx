import React, { useState } from "react";
import "./style.css";
import Button from "../Button/Button";

export type OnboardingStepType = {
  title?: React.ReactNode;
  description?: React.ReactNode;
  illustration?: React.ReactNode;
};

export type OnboardingPropsType = {
  steps: OnboardingStepType[];
  /** Initial step index (controlled via `step` when provided). */
  step?: number;
  onStepChange?: (step: number) => void;
  onComplete?: () => void;
  onSkip?: () => void;
  nextLabel?: string;
  backLabel?: string;
  finishLabel?: string;
  skipLabel?: string;
  className?: string;
};

/**
 * Guided multi-step spotlight (Figma: Onboarding / Benefits modal).
 * Renders one step at a time with Back/Next, dots, Skip and Finish.
 */
const Onboarding: React.FC<OnboardingPropsType> = ({
  steps,
  step,
  onStepChange,
  onComplete,
  onSkip,
  nextLabel = "بعدی",
  backLabel = "قبلی",
  finishLabel = "شروع",
  skipLabel = "رد کردن",
  className,
}) => {
  const isControlled = step !== undefined;
  const [internalStep, setInternalStep] = useState(0);
  const current = isControlled ? step : internalStep;
  const lastIndex = Math.max(0, steps.length - 1);
  const clamped = Math.min(Math.max(current, 0), lastIndex);
  const isFirst = clamped === 0;
  const isLast = clamped === lastIndex;

  const goTo = (next: number) => {
    if (!isControlled) setInternalStep(next);
    onStepChange?.(next);
  };

  const currentStep = steps[clamped];

  return (
    <div className={`onboarding ${className ? className : ""}`.trim()} role="group" aria-label="Onboarding">
      {currentStep?.illustration ? (
        <div className="onboarding-illustration" aria-hidden="true">
          {currentStep.illustration}
        </div>
      ) : null}
      {currentStep?.title ? <h3 className="onboarding-title">{currentStep.title}</h3> : null}
      {currentStep?.description ? (
        <p className="onboarding-description">{currentStep.description}</p>
      ) : null}

      <div className="onboarding-dots" aria-hidden="true">
        {steps.map((_, index) => (
          <span key={index} className={`onboarding-dot ${index === clamped ? "active" : ""}`} />
        ))}
      </div>

      <div className="onboarding-actions">
        {onSkip && !isLast ? (
          <Button label={skipLabel} colorType="subtleLink" onClick={onSkip} />
        ) : (
          <span />
        )}
        <span className="onboarding-nav">
          {!isFirst ? (
            <Button label={backLabel} colorType="secondary" onClick={() => goTo(clamped - 1)} />
          ) : null}
          {!isLast ? (
            <Button label={nextLabel} colorType="primary" onClick={() => goTo(clamped + 1)} />
          ) : (
            <Button label={finishLabel} colorType="primary" onClick={() => onComplete?.()} />
          )}
        </span>
      </div>
    </div>
  );
};

Onboarding.displayName = "Onboarding";

export default Onboarding;
