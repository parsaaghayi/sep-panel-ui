import React, { useId } from "react";
import Avatar, { type AvatarPropsType } from "./Avatar";

export type AvatarGroupPropsType = {
  /** Avatars to show (image or initials, via Avatar props). */
  items?: AvatarPropsType[];
  /** Avatar children (alternative to `items`). */
  children?: React.ReactNode;
  /** Maximum number of avatars shown before a "+N" overflow (default: all). */
  max?: number;
  size?: AvatarPropsType["size"];
  className?: string;
  /** Accessible label for the group; defaults to a count summary. */
  "aria-label"?: string;
};

/**
 * Overlapping avatar stack (Figma: Avatar group). Overflow beyond `max`
 * collapses into a "+N" bubble. Logical ordering mirrors in RTL.
 */
const AvatarGroup: React.FC<AvatarGroupPropsType> = ({
  items,
  children,
  max,
  size = "md",
  className,
  "aria-label": ariaLabel,
}) => {
  const reactId = useId().replace(/:/g, "");
  const total = items ? items.length : React.Children.count(children);
  const shownCount = max !== undefined && max >= 0 ? Math.min(max, total) : total;
  const overflow = total - shownCount;

  return (
    <span
      className={`avatar-group ${className ? className : ""}`.trim()}
      role="group"
      aria-label={ariaLabel ?? `${total} avatars`}
    >
      {items
        ? items.slice(0, shownCount).map((item, index) => (
            <Avatar key={`${item.picUrl ?? item.initials ?? index}-${index}`} {...item} size={item.size ?? size} />
          ))
        : React.Children.toArray(children).slice(0, shownCount)}
      {overflow > 0 ? (
        <span
          className={`avatar-group-overflow avatar-${size}`}
          role="img"
          aria-label={`+${overflow}`}
          data-testid={`avatar-group-overflow-${reactId}`}
        >
          <span aria-hidden="true">+{overflow}</span>
        </span>
      ) : null}
    </span>
  );
};

AvatarGroup.displayName = "AvatarGroup";

export default AvatarGroup;
