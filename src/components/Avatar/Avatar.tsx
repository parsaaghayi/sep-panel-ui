import React from "react";
import "./style.css";

import avatar from "./../../images/avatar.svg";

export type AvatarSizeType = "xs" | "sm" | "md" | "lg" | "xl";

export type AvatarPropsType = {
  picUrl?: string;
  className?: string;
  /**
   * Visual size (defaults to the historical 40px md).
   * Figma (Entity avatar) diameters: xs 24, sm 32, md 40, lg 96, xl 128.
   */
  size?: AvatarSizeType;
  /** Two-letter initials shown when there is no image (also the fallback). */
  initials?: string;
  /** Accessible name; rendered as img alt / aria-label when provided. */
  alt?: string;
  /** Presence/status dot appearance (custom color via `statusColor`). */
  status?: "online" | "busy" | "away" | "offline";
  statusColor?: string;
};

const STATUS_CLASS: Record<NonNullable<AvatarPropsType["status"]>, string> = {
  online: "avatar-status-online",
  busy: "avatar-status-busy",
  away: "avatar-status-away",
  offline: "avatar-status-offline",
};

/**
 * Figma presence disc glyph: a person silhouette inside the colored disc
 * at the avatar's top-right (white on saturated discs, dark on offline).
 */
const StatusGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <circle cx="12" cy="8" r="4" />
    <path d="M12 13c-4 0-7 2.4-7 6v1.5h14V19c0-3.6-3-6-7-6Z" />
  </svg>
);

const Avatar: React.FC<AvatarPropsType> = ({
  picUrl,
  className,
  size = "md",
  initials,
  alt,
  status,
  statusColor,
}) => {
  const showImage = Boolean(picUrl);
  const fallbackInitials = initials?.trim().slice(0, 2).toUpperCase();
  const hasAccessibleName = Boolean(alt);

  return (
    <span
      className={`avatar-container avatar-${size} ${className ? className : ""}`.trim()}
      role={hasAccessibleName ? "img" : undefined}
      aria-label={hasAccessibleName ? alt : undefined}
      aria-hidden={hasAccessibleName ? undefined : true}
      data-size={size}
      style={
        showImage
          ? {
              background: `url('${picUrl}')`,
              backgroundPosition: "center",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
            }
          : undefined
      }
    >
      {!showImage &&
        (fallbackInitials ? (
          <span className="avatar-initials" aria-hidden="true">
            {fallbackInitials}
          </span>
        ) : (
          <img className="avatar-defaultImage" src={avatar} alt="" aria-hidden="true" />
        ))}
      {status ? (
        <span
          className={`avatar-status ${STATUS_CLASS[status]}`}
          style={statusColor ? { backgroundColor: statusColor } : undefined}
          aria-hidden="true"
        >
          <StatusGlyph />
        </span>
      ) : null}
    </span>
  );
};

Avatar.displayName = "Avatar";

export default Avatar;
