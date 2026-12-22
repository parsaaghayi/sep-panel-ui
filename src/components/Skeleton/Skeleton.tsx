import React from "react";
import "./style.css";

export type SkeletonVariant = "rect" | "circle" | "text";

export type SkeletonPropsType = {
  /** rect (default), circle, or text lines. */
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number | string;
  /** Number of lines for variant="text" (default 3). */
  lines?: number;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Layout-stable placeholder shown while content loads.
 * Decorative by default (`aria-hidden`); announce loading via a surrounding
 * live region/status from the caller instead.
 */
const Skeleton: React.FC<SkeletonPropsType> = ({
  variant = "rect",
  width,
  height,
  lines = 3,
  className,
  style,
}) => {
  const dimension = (value: number | string | undefined) =>
    value === undefined ? undefined : typeof value === "number" ? `${value}px` : value;

  if (variant === "text") {
    const lineCount = Math.max(1, Math.floor(lines));
    return (
      <span
        className={`skeleton skeleton-text ${className ? className : ""}`.trim()}
        style={{ ...style, width: dimension(width) }}
        aria-hidden="true"
        data-testid="skeleton"
      >
        {Array.from({ length: lineCount }, (_, index) => (
          <span
            key={index}
            className="skeleton skeleton-text-line"
            style={{
              height: dimension(height),
              width: index === lineCount - 1 && lineCount > 1 ? "60%" : "100%",
            }}
          />
        ))}
      </span>
    );
  }

  return (
    <span
      className={`skeleton skeleton-${variant} ${className ? className : ""}`.trim()}
      style={{ ...style, width: dimension(width), height: dimension(height) }}
      aria-hidden="true"
      data-testid="skeleton"
    />
  );
};

Skeleton.displayName = "Skeleton";

export default Skeleton;
