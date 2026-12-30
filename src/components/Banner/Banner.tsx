import React from "react";
import Icon from "../Icon/Icon";
import "./style.css";

export type BannerKind = "info" | "success" | "warning" | "error";

export type BannerPropsType = {
  kind?: BannerKind;
  /** Omit for the variant icon, pass null to hide it, or pass custom artwork. */
  icon?: React.ReactNode;
  /** Replaces or hides the dismiss artwork without removing the button. */
  closeIcon?: React.ReactNode;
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

const FIGMA_ICONS = {
  info: "banner-info",
  warning: "banner-warning",
  error: "banner-error",
} as const;

const LegacySuccessGlyph = () => (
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
  icon,
  closeIcon,
  children,
  title,
  action,
  closable = false,
  onClose,
  closeLabel = "بستن",
  className,
}) => {
  const isError = kind === "error";
  const legacyIcon = icon === undefined && kind === "success";
  const defaultIcon = kind === "success" ? <LegacySuccessGlyph /> : <Icon name={FIGMA_ICONS[kind]} />;
  return (
    <div
      className={`banner banner-${kind} ${className ? className : ""}`.trim()}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      {icon !== null && icon !== false ? (
        <span className={`banner-icon${legacyIcon ? " banner-icon-legacy" : ""}`} aria-hidden="true">
          {icon === undefined ? defaultIcon : icon}
        </span>
      ) : null}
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
          {closeIcon !== null && closeIcon !== false ? (
            <span aria-hidden="true">{closeIcon === undefined ? "×" : closeIcon}</span>
          ) : null}
        </button>
      ) : null}
    </div>
  );
};

Banner.displayName = "Banner";

export default Banner;
