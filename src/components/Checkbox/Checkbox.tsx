import React from "react";
import "./style.css";

export type CheckboxPropsType = {
  /** Label content; any ReactNode. */
  label?: React.ReactNode;
  checked: boolean;
  className?: string;
  disabled?: boolean;
  name?: string;
  id: string;
  required?: boolean;
  /** Mixed state: shows a dash. Wins over `checked` visually and via aria. */
  indeterminate?: boolean;
  /** Figma error state: red (#FF5630) border around the box. */
  invalid?: boolean;
  /** Called with the next boolean, not a DOM event or updater function. Accepts a React state setter. */
  onChange: React.Dispatch<React.SetStateAction<boolean>>;
};

const Checkbox = React.forwardRef<HTMLInputElement, CheckboxPropsType>(({
  label,
  checked,
  className,
  disabled,
  name,
  id,
  required,
  indeterminate = false,
  invalid = false,
  onChange,
}, ref) => {
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (inputRef.current) inputRef.current.indeterminate = indeterminate;
  }, [indeterminate]);

  function toggle() {
    onChange(!checked);
  }

  const setRefs = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof ref === "function") ref(node);
    else if (ref) ref.current = node;
  };

  return (
    <div
      className={`checkbox-container ${indeterminate ? "indeterminate" : ""} ${invalid ? "invalid" : ""} ${className ? className : ""}`}
    >
      <input
        ref={setRefs}
        type="checkbox"
        className={`checkbox-input ${disabled ? "disabled" : ""} ${indeterminate ? "indeterminate" : ""} ${invalid ? "invalid" : ""}`}
        name={name ? name : ""}
        id={id}
        disabled={disabled}
        checked={checked}
        aria-checked={indeterminate ? "mixed" : undefined}
        aria-invalid={invalid || undefined}
        onChange={toggle}
      />
      <span
        className={`checkbox-square ${disabled ? "disabled" : ""} ${indeterminate ? "indeterminate" : ""} ${invalid ? "invalid" : ""}`}
        aria-hidden="true"
      >
        {/* Figma glyphs: check tick / indeterminate dash, ink ~8×6 and 8×2. */}
        <svg
          className="checkbox-check"
          viewBox="0 0 10 8"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <path
            d="M1.5 4.2 4 6.8 8.5 1.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="checkbox-dash" aria-hidden="true" />
      </span>
      {label !== undefined && label !== null && label !== "" ? (
        <label htmlFor={id} className={`checkbox-label ${disabled ? "disabled" : ""}`}>
          {label}
        </label>
      ) : null}
      {required && (
        <span className="checkbox-required" aria-hidden="true">
          *
        </span>
      )}
    </div>
  );
});

Checkbox.displayName = "Checkbox";

export default Checkbox;
