import React, { useId } from "react";
import "./style.css";

export type RangePropsType = {
  label?: React.ReactNode;
  hint?: React.ReactNode;
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
  /** Show the current value bubble (defaults to showing when label exists). */
  showValue?: boolean;
  formatValue?: (value: number) => string;
  onChange?: (value: number) => void;
  id?: string;
  name?: string;
  className?: string;
  "aria-label"?: string;
  "aria-describedby"?: string;
};

/**
 * Single-thumb range slider (Figma: Range). Native input keeps keyboard/
 * screen-reader behaviour; styling follows the design tokens and mirrors
 * in RTL via logical direction.
 */
const Range = React.forwardRef<HTMLInputElement, RangePropsType>(function Range(
  {
    label,
    hint,
    value,
    defaultValue,
    min = 0,
    max = 100,
    step = 1,
    disabled = false,
    showValue = true,
    formatValue,
    onChange,
    id,
    name,
    className,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedBy,
  },
  forwardedRef,
) {
  const reactId = useId().replace(/:/g, "");
  const baseId = id ?? `range-${reactId}`;
  const hintId = `${baseId}-hint`;
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState<number>(defaultValue ?? min);
  const current = isControlled ? (value as number) : internal;

  const describedBy =
    [ariaDescribedBy, hint ? hintId : undefined].filter(Boolean).join(" ") || undefined;

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const next = Number(event.target.value);
    if (!isControlled) setInternal(next);
    onChange?.(next);
  };

  return (
    <div className={`range-container ${disabled ? "disabled" : ""} ${className ? className : ""}`.trim()}>
      {label ? (
        <label htmlFor={baseId} className="range-label">
          {label}
        </label>
      ) : null}
      <div className="range-row">
        <input
          ref={forwardedRef}
          id={baseId}
          name={name}
          type="range"
          className="range-input"
          min={min}
          max={max}
          step={step}
          value={current}
          disabled={disabled}
          aria-label={ariaLabel ?? (label ? undefined : "Range")}
          aria-describedby={describedBy}
          aria-valuetext={formatValue ? formatValue(current) : undefined}
          onChange={handleChange}
        />
        {showValue ? (
          <span className="range-value" aria-hidden="true">
            {formatValue ? formatValue(current) : current}
          </span>
        ) : null}
      </div>
      {hint ? (
        <p className="range-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
    </div>
  );
});

Range.displayName = "Range";

export default Range;
