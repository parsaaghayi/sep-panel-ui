import React from "react";
import check from "../../images/figma-icons/checkbox/checkbox-check.svg";
import checkActive from "../../images/figma-icons/checkbox/checkbox-check-active.svg";
import checkDisabled from "../../images/figma-icons/checkbox/checkbox-check-disabled.svg";
import dash from "../../images/figma-icons/checkbox/checkbox-dash.svg";
import dashActive from "../../images/figma-icons/checkbox/checkbox-dash-active.svg";
import dashDisabled from "../../images/figma-icons/checkbox/checkbox-dash-disabled.svg";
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
  /** Checked mark: omit for the default artwork, or pass null to hide it. */
  checkedIcon?: React.ReactNode;
  /** Mixed-state mark: omit for the default artwork, or pass null to hide it. */
  indeterminateIcon?: React.ReactNode;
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
  checkedIcon,
  indeterminateIcon,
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

  const mark = indeterminate ? indeterminateIcon : checkedIcon;
  const markWidth = indeterminate ? 8 : 9;
  const markHeight = indeterminate ? 2 : 7;
  const defaultMark = indeterminate ? dash : check;
  const disabledMark = indeterminate ? dashDisabled : checkDisabled;
  const activeMark = indeterminate ? dashActive : checkActive;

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
        {checked || indeterminate ? (
          mark === undefined ? (
            <>
              <img className="checkbox-mark" src={disabled ? disabledMark : defaultMark} width={markWidth} height={markHeight} alt="" />
              {!disabled ? (
                <img className="checkbox-mark-active" src={activeMark} width={markWidth} height={markHeight} alt="" />
              ) : null}
            </>
          ) : mark
        ) : null}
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
