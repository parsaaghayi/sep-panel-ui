import React from "react";
import "./style.css";

type Enumerate<N extends number, Acc extends number[] = []> = Acc["length"] extends N
  ? Acc[number]
  : Enumerate<N, [...Acc, Acc["length"]]>;

type IntRange<F extends number, T extends number> = Exclude<Enumerate<T>, Enumerate<F>>;

type zeroToHundred = IntRange<0, 101>;

export type ProgressbarColorType = "primary" | "success" | "warning" | "danger" | "neutral";

export type ProgressbarPropsType = {
  filled: zeroToHundred;
  /** Bar color (defaults to the historical primary/complete-success switch). */
  color?: ProgressbarColorType;
  /** Optional caption rendered below the bar. */
  label?: React.ReactNode;
  /** Show percentage text at the logical end. */
  showValue?: boolean;
  size?: "sm" | "md" | "lg";
  /** Accessible name; defaults to "Progress". */
  "aria-label"?: string;
};

const Progressbar: React.FC<ProgressbarPropsType> = ({
  filled,
  color,
  label,
  showValue = false,
  size = "md",
  "aria-label": ariaLabel = "Progress",
}) => {
  const resolvedColor: ProgressbarColorType =
    color ?? (filled >= 100 ? "success" : "primary");
  const clamped = Math.min(100, Math.max(0, filled));

  return (
    <div className={`progressbar-container progressbar-${size}`}>
      <div
        className="progressbar-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={clamped}
        aria-label={ariaLabel}
      >
        <span
          className={`progressbar-fill progressbar-fill-${resolvedColor}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {label || showValue ? (
        <div className="progressbar-meta">
          {label ? <span className="progressbar-label">{label}</span> : <span />}
          {showValue ? <span className="progressbar-value">{clamped}%</span> : null}
        </div>
      ) : null}
    </div>
  );
};

export default Progressbar;
