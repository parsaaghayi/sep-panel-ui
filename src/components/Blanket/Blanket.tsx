import React from "react";
import "./style.css";

export type BlanketPropsType = {
  /** Content shown on the blanket (usually a spinner + text). */
  children?: React.ReactNode;
  /** Dim (true) or transparent overlay. */
  dimmed?: boolean;
  /** Announce as a busy region. */
  busy?: boolean;
  className?: string;
};

/**
 * Full-area blocking overlay (Figma: Blanket). Covers its positioned parent;
 * pointer events are blocked while rendered.
 */
const Blanket: React.FC<BlanketPropsType> = ({
  children,
  dimmed = true,
  busy = false,
  className,
}) => {
  return (
    <div
      className={`blanket ${dimmed ? "blanket-dimmed" : ""} ${className ? className : ""}`.trim()}
      role={busy ? "status" : undefined}
      aria-busy={busy || undefined}
      aria-live={busy ? "polite" : undefined}
    >
      {children}
    </div>
  );
};

Blanket.displayName = "Blanket";

export default Blanket;
