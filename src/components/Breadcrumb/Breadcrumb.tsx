import React, { ReactElement } from "react";
import "./style.css";

export type BreadcrumbItemType = {
  label: string | ReactElement;
  href?: string;
  current?: boolean;
};

export type BreadcrumbPropsType = {
  /** Legacy string/element titles (kept working) or structured items. */
  titles?: (string | ReactElement)[];
  items?: BreadcrumbItemType[];
  /** Reading direction for the separator (defaults to current dir). */
  direction?: "rtl" | "ltr";
  className?: string;
  "aria-label"?: string;
};

const Breadcrumb: React.FC<BreadcrumbPropsType> = ({
  titles,
  items,
  direction,
  className,
  "aria-label": ariaLabel = "Breadcrumb",
}) => {
  const resolvedItems: BreadcrumbItemType[] =
    items ??
    (titles ?? []).map((title, index) => ({
      label: title,
      current: index === (titles?.length ?? 0) - 1,
    }));

  return (
    <nav
      className={`breadcrumb-container ${className ? className : ""}`.trim()}
      aria-label={ariaLabel}
      dir={direction}
    >
      <ol className="breadcrumb-list">
        {resolvedItems.map((item, index) => {
          const isLast = index === resolvedItems.length - 1;
          const content = item.label;
          return (
            <li className="breadcrumb-item" key={index}>
              {item.current || isLast ? (
                <span aria-current="page" className="breadcrumb-current">
                  {content}
                </span>
              ) : item.href ? (
                <a className="breadcrumb-link" href={item.href}>
                  {content}
                </a>
              ) : (
                <span className="breadcrumb-text">{content}</span>
              )}
              {!isLast ? (
                <span className="breadcrumb-slash" aria-hidden="true">
                  /
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default Breadcrumb;
