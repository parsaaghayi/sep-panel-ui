import React from "react";
import "./style.css";
import type { TagColorType } from "../Tag/Tag";

export type LozengePropsType = {
  children?: React.ReactNode;
  color?: TagColorType;
  /** Leading icon node. */
  icon?: React.ReactNode;
  className?: string;
};

/**
 * Uppercase status pill (Figma: Lozenge). Presentational sibling of Tag with
 * stronger background + semibold text for status/category labels.
 */
const Lozenge: React.FC<LozengePropsType> = ({ children, color = "default", icon, className }) => {
  return (
    <span className={`lozenge lozenge-${color} ${className ? className : ""}`.trim()}>
      {icon !== undefined && icon !== null ? (
        <span className="lozenge-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="lozenge-label">{children}</span>
    </span>
  );
};

Lozenge.displayName = "Lozenge";

export default Lozenge;
