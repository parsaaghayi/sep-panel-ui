import React from "react";
import "./style.css";

import avatar from "./../../images/avatar.svg";
import { figmaIcons } from "../Icon/icons";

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
  /** Replaces or hides the default image when neither picUrl nor initials is supplied. */
  fallbackIcon?: React.ReactNode;
  /** Replaces or hides the status badge without changing the avatar content. */
  statusIcon?: React.ReactNode;
};

const STATUS_CLASS: Record<NonNullable<AvatarPropsType["status"]>, string> = {
  online: "avatar-status-online",
  busy: "avatar-status-busy",
  away: "avatar-status-away",
  offline: "avatar-status-offline",
};

const PRESENCE_SIZE = {
  xs: ["-24", 12],
  sm: ["-32", 14],
  md: ["", 15],
  lg: ["-96", 18],
  xl: ["-96", 20],
} as const;

const PRESENCE_STATE = { online: "online", busy: "busy", away: "focus", offline: "offline" } as const;
const PRESENCE_MARK = { online: 0, busy: 7, away: 11, offline: 6 } as const;

const Avatar: React.FC<AvatarPropsType> = ({
  picUrl,
  className,
  size = "md",
  initials,
  alt,
  status,
  statusColor,
  fallbackIcon,
  statusIcon,
}) => {
  const showImage = Boolean(picUrl);
  const fallbackInitials = initials?.trim().slice(0, 2).toUpperCase();
  const hasAccessibleName = Boolean(alt);
  const [presenceSuffix, presenceSize] = PRESENCE_SIZE[size];
  const showExactPresence = statusIcon === undefined && !statusColor;
  const presenceName = status ? `avatar-presence-${PRESENCE_STATE[status]}${presenceSuffix}` as const : undefined;
  const markName = status && status !== "online" ? `avatar-presence-${PRESENCE_STATE[status]}-mark` as const : undefined;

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
        ) : fallbackIcon === undefined ? (
          <img className="avatar-defaultImage" src={avatar} alt="" aria-hidden="true" />
        ) : fallbackIcon)}
      {status && statusIcon !== null && statusIcon !== false ? (
        <span
          className={`avatar-status ${STATUS_CLASS[status]}${showExactPresence ? " avatar-status-exact" : ""}`}
          style={statusColor ? { backgroundColor: statusColor } : undefined}
          aria-hidden="true"
        >
          {showExactPresence && presenceName ? (
            <img src={figmaIcons[presenceName]} width={presenceSize} height={presenceSize} alt="" />
          ) : statusIcon === undefined && markName ? (
            <img src={figmaIcons[markName]} width={PRESENCE_MARK[status]} height={PRESENCE_MARK[status]} alt="" />
          ) : statusIcon}
        </span>
      ) : null}
    </span>
  );
};

Avatar.displayName = "Avatar";

export default Avatar;
