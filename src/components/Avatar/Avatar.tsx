import React from "react";
import "./style.css";

import avatar from "./../../images/avatar.svg";

export type AvatarSizeType = "xs" | "sm" | "md" | "lg" | "xl";

export type AvatarPropsType = {
  picUrl?: string;
  className?: string;
  /** Visual size (defaults to the historical 40px md). */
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
        />
      ) : null}
    </span>
  );
};

Avatar.displayName = "Avatar";

export default Avatar;
