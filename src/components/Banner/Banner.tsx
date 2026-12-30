import React from "react";
import "./style.css";
import Info from "./../../images/info.svg";
import Success from "./../../images/success.svg";
import Error from "./../../images/error.svg";
import Warning from "./../../images/warning.svg";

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

const ICONS: Record<BannerKind, string> = {
  info: Info,
  success: Success,
  warning: Warning,
  error: Error,
};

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
      <img className="banner-icon" src={ICONS[kind]} alt="" aria-hidden="true" />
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
