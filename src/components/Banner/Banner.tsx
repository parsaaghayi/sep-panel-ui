import React from "react";
import "./style.css";

export type BannerKind = "info" | "success" | "warning" | "error";

export type BannerPropsType = {
  kind?: BannerKind;
  /** Banner message (supports ReactNode). */
  children?: React.ReactNode;
  /** Optional title rendered above the message. */
  title?: React.ReactNode;
  /** Action node rendered at the logical end. */
  action?: React.ReactNode;
  /** Show a close (×) button. */
  closable?: boolean;
  onClose?: () => void;
  closeLabel?: string;
  className?: string;
};

/** Figma banner icon: person glyph knocked out of a solid disc. */
const BannerGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <circle cx="12" cy="8" r="4" />
    <path d="M12 13c-4 0-7 2.4-7 6v1.5h14V19c0-3.6-3-6-7-6Z" />
  </svg>
);

/**
 * Full-width page banner (Figma: Banner / Section Message family).
 * Errors announce assertively; the rest politely.
 */
const Banner: React.FC<BannerPropsType> = ({
  kind = "info",
  children,
  title,
  action,
  closable = false,
  onClose,
  closeLabel = "بستن",
  className,
}) => {
  const isError = kind === "error";
  return (
    <div
      className={`banner banner-${kind} ${className ? className : ""}`.trim()}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      <span className="banner-icon" aria-hidden="true">
        <BannerGlyph />
      </span>
      <div className="banner-body">
        {title ? <p className="banner-title">{title}</p> : null}
        {children ? <p className="banner-message">{children}</p> : null}
      </div>
      {action ? <span className="banner-action">{action}</span> : null}
      {closable ? (
        <button
          type="button"
          className="banner-close"
          aria-label={closeLabel}
          onClick={onClose}
        >
          <span aria-hidden="true">×</span>
        </button>
      ) : null}
    </div>
  );
};

Banner.displayName = "Banner";

export default Banner;
