import React from "react";
import "./style.css";

export type EmptyStatePropsType = {
  /** Illustration/icon node shown above the title. */
  illustration?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Primary action node (usually a Button). */
  action?: React.ReactNode;
  className?: string;
};

/**
 * Centered placeholder for empty lists/pages (Figma: Empty state).
 * Decorative by default; give `title` a heading role via the consumer if
 * it must be announced.
 */
const EmptyState: React.FC<EmptyStatePropsType> = ({
  illustration,
  title,
  description,
  action,
  className,
}) => {
  return (
    <div className={`emptyState ${className ? className : ""}`.trim()}>
      {illustration ? (
        <div className="emptyState-illustration" aria-hidden="true">
          {illustration}
        </div>
      ) : null}
      {title ? <h3 className="emptyState-title">{title}</h3> : null}
      {description ? <p className="emptyState-description">{description}</p> : null}
      {action ? <div className="emptyState-action">{action}</div> : null}
    </div>
  );
};

EmptyState.displayName = "EmptyState";

export default EmptyState;
