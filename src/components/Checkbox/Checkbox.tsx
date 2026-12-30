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
      className={`checkbox-container ${indeterminate ? "indeterminate" : ""} ${className ? className : ""}`}
    >
      <input
        ref={setRefs}
        type="checkbox"
        className={`checkbox-input ${disabled ? "disabled" : ""} ${indeterminate ? "indeterminate" : ""}`}
        name={name ? name : ""}
        id={id}
        disabled={disabled}
        checked={checked}
        aria-checked={indeterminate ? "mixed" : undefined}
        onChange={toggle}
      />
      <span
        className={`checkbox-square ${disabled ? "disabled" : ""} ${indeterminate ? "indeterminate" : ""}`}
        aria-hidden="true"
      ></span>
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
