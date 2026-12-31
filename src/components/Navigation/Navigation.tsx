import React, { useId } from "react";
import "./style.css";

export type NavigationItemType = {
  label: React.ReactNode;
  href?: string;
  /** Marks the item as the current page (aria-current="page"). */
  current?: boolean;
  icon?: React.ReactNode;
  onClick?: () => void;
};

export type NavigationPropsType = {
  items: NavigationItemType[];
  variant?: "default" | "global" | "product";
  brand?: React.ReactNode;
  actions?: React.ReactNode;
  direction?: "rtl" | "ltr";
  /** Accessible name of the nav landmark. */
  "aria-label"?: string;
  className?: string;
};

/**
 * Horizontal navigation links (Figma: Navigation). Rendered as a `<nav>`
 * landmark; the current item carries `aria-current="page"`.
 */
const Navigation: React.FC<NavigationPropsType> = ({
  items,
  variant = "default",
  brand,
  actions,
  direction,
  "aria-label": ariaLabel = "Navigation",
  className,
}) => {
  const baseId = useId().replace(/:/g, "");
  return (
    <nav
      className={`navigation ${className ? className : ""}`.trim()}
      aria-label={ariaLabel}
      dir={direction}
      data-variant={variant}
      data-testid={`navigation-${baseId}`}
    >
      {brand != null ? <div className="navigation-brand">{brand}</div> : null}
      <ul className="navigation-list">
        {items.map((item, index) => {
          const content = (
            <>
              {item.icon !== undefined && item.icon !== null ? (
                <span className="navigation-icon" aria-hidden="true">
                  {item.icon}
                </span>
              ) : null}
              <span className="navigation-label">{item.label}</span>
            </>
          );
          const classNameItem = `navigation-item ${item.current ? "current" : ""}`.trim();
          return (
            <li key={index}>
              {item.href ? (
                <a
                  className={classNameItem}
                  href={item.href}
                  aria-current={item.current ? "page" : undefined}
                  onClick={item.onClick}
                >
                  {content}
                </a>
              ) : (
                <button
                  type="button"
                  className={classNameItem}
                  aria-current={item.current ? "page" : undefined}
                  onClick={item.onClick}
                >
                  {content}
                </button>
              )}
            </li>
          );
        })}
      </ul>
      {actions != null ? <div className="navigation-actions">{actions}</div> : null}
    </nav>
  );
};

Navigation.displayName = "Navigation";

export default Navigation;
