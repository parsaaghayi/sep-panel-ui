import React from "react";
import "./style.css";

export type CheckboxPropsType = {
  label?: string;
  checked: boolean;
  className?: string;
  disabled?: boolean;
  name?: string;
  id: string;
  required?: boolean;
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
  onChange,
}, ref) => {
  function toggle() {
    onChange(!checked);
  }
  return (
    <div className={`checkbox-container ${className ? className : ""}`}>
      <input
        ref={ref}
        type="checkbox"
        className={`checkbox-input ${disabled ? "disabled" : ""}`}
        name={name ? name : ""}
        id={id}
        disabled={disabled}
        checked={checked}
        onChange={toggle}
      />
      <span className={`checkbox-square ${disabled ? "disabled" : ""}`}></span>
      <label htmlFor={id} className={`checkbox-label ${disabled ? "disabled" : ""}`}>
        {label}
      </label>
      {required && <span className="checkbox-required">*</span>}
    </div>
  );
});

Checkbox.displayName = "Checkbox";

export default Checkbox;
