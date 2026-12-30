import React from "react";
import { figmaIcons, type IconName } from "./icons";

export type IconPropsType = {
  /** Figma icon name (Global Icons set, kebab-case layer name). */
  name: IconName;
  /** Rendered size in px (default 24, the Figma master size). */
  size?: number;
  className?: string;
  /** Accessible name; when set the icon is exposed as an image. */
  title?: string;
  "aria-label"?: string;
};

/**
 * A Figma icon asset rendered at the requested size. Decorative by
 * default (aria-hidden); pass `title` to expose it to assistive tech.
 */
const Icon: React.FC<IconPropsType> = ({
  name,
  size = 24,
  className,
  title,
  "aria-label": ariaLabel,
}) => {
  const accessibleName = title ?? ariaLabel;
  return (
    <img
      src={figmaIcons[name]}
      alt={accessibleName ?? ""}
      aria-label={accessibleName}
      aria-hidden={accessibleName ? undefined : true}
      role={accessibleName ? "img" : undefined}
      width={size}
      height={size}
      className={className}
      draggable={false}
    />
  );
};

Icon.displayName = "Icon";

export default Icon;
export { iconNames, figmaIcons, type IconName } from "./icons";
