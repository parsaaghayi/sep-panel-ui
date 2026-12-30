import React from "react";
import "./style.css";

export type PageTemplatePropsType = {
  /** Page title area (usually PageHeader). */
  header?: React.ReactNode;
  /** Main content (scrollable region when `scrollable` is true). */
  children?: React.ReactNode;
  /** Sticky footer (actions). */
  footer?: React.ReactNode;
  /** When true, only the body scrolls; header/footer stay fixed. */
  scrollable?: boolean;
  className?: string;
};

/**
 * App page shell (Figma: Page Template): fixed header/footer with a
 * scrollable body — the layout the "advanced filter" modal scenario needs.
 */
const PageTemplate: React.FC<PageTemplatePropsType> = ({
  header,
  children,
  footer,
  scrollable = true,
  className,
}) => {
  return (
    <div className={`pageTemplate ${scrollable ? "pageTemplate-scrollable" : ""} ${className ? className : ""}`.trim()}>
      {header ? <header className="pageTemplate-header">{header}</header> : null}
      <main className="pageTemplate-body">{children}</main>
      {footer ? <footer className="pageTemplate-footer">{footer}</footer> : null}
    </div>
  );
};

PageTemplate.displayName = "PageTemplate";

export default PageTemplate;
