import React from "react";
import "./style.css";

export type TagColorType =
  | "default"
  | "primary"
  | "success"
  | "warning"
  | "danger"
  | "neutral"
  | "purple";

export type TagPropsType = {
  /** Tag content. */
  children?: React.ReactNode;
  color?: TagColorType;
  /** Leading icon node. */
  icon?: React.ReactNode;
  /** Show a remove (×) button; calls `onRemove` when clicked. */
  closable?: boolean;
  onRemove?: () => void;
  /** Accessible name of the remove button. */
  removeLabel?: string;
  className?: string;
};

/**
 * Small removable/label chip (Figma: Tag / Lozenge family). Read-only by
 * default; pass `closable` + `onRemove` for removable tags.
 */
const Tag: React.FC<TagPropsType> = ({
  children,
  color = "default",
  icon,
  closable = false,
  onRemove,
  removeLabel = "Remove",
  className,
}) => {
  return (
    <span className={`tag tag-${color} ${className ? className : ""}`.trim()}>
      {icon !== undefined && icon !== null ? (
        <span className="tag-icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <span className="tag-label">{children}</span>
      {closable ? (
        <button
          type="button"
          className="tag-remove"
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <span aria-hidden="true">×</span>
        </button>
      ) : null}
    </span>
  );
};

Tag.displayName = "Tag";

export default Tag;
