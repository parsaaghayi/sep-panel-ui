import React from "react";
import "./style.css";
import cross from "./../../images/cross.svg";
import check from "./../../images/check.svg";
import dot from "./../../images/dot.svg";

export type ToggleProps = {
  status: boolean;
  disabled?: boolean;
  /** Called without arguments on activation. The parent must update status; disabled suppresses it. */
  onChange: () => void;
};

const Toggle = React.forwardRef<HTMLDivElement, ToggleProps>(({ status, disabled = false, onChange }, ref) => {
  function handleClick() {
    if (!disabled) {
      onChange();
    }
  }

  return (
    <div className="toggle-container">
      <div
        ref={ref}
        className={`toggle-body ${status ? "active" : "not-active"} ${disabled ? "disable" : ""}`}
        onClick={handleClick}
      >
        {status ? <img src={check} alt="check icon" /> : <img src={cross} alt="cross icon" />}
        <img src={dot} alt="dot icon" />
      </div>
    </div>
  );
});

Toggle.displayName = "Toggle";

export default Toggle;
