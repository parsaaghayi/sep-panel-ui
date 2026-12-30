import React from "react";
import "./style.css";

export type BadgeColorType =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  /** Figma light variant: #E3FCEF bg, #006644 text. */
  | "successLight"
  /** Figma light variant: #FFEBE6 bg, #BF3800 text. */
  | "dangerLight";

export type BadgePropsType = {
  /** Badge content (usually a count). */
  children?: React.ReactNode;
  /** Standalone count (used when children are omitted). */
  count?: number;
  /** Hide when count is 0. */
  showZero?: boolean;
  /** Cap display at "99+" when count exceeds 99. */
  max?: number;
  color?: BadgeColorType;
  /** Dot-only badge (no text). */
  dot?: boolean;
  className?: string;
  "aria-label"?: string;
};

/**
 * Small count/status indicator (Figma: Badge). Rendered standalone or
 * absolutely positioned over a wrapper when used as an overlay
 * (`position: relative` parent + `Badge` child — see stories).
 */
const Badge: React.FC<BadgePropsType> = ({
  children,
  count,
  showZero = false,
  max = 99,
  color = "primary",
  dot = false,
  className,
  "aria-label": ariaLabel,
}) => {
  const label = count !== undefined ? Math.max(0, Math.floor(count)) : undefined;
  if (label !== undefined && label === 0 && !showZero && !dot) return null;
  if (dot) {
    return (
      <span
        className={`badge badge-dot badge-${color} ${className ? className : ""}`.trim()}
        role="img"
        aria-label={ariaLabel}
        aria-hidden={ariaLabel ? undefined : true}
      />
    );
  }
  const text = label !== undefined ? (label > max ? `${max}+` : String(label)) : children;
  return (
    <span
      className={`badge badge-${color} ${className ? className : ""}`.trim()}
      role="img"
      aria-label={ariaLabel ?? (label !== undefined ? String(label) : undefined)}
    >
      {text}
    </span>
  );
};

Badge.displayName = "Badge";

export default Badge;
