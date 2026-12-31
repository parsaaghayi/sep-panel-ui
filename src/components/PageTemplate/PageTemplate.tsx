import React, { useId, useState } from "react";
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
  globalNavigation?: React.ReactNode;
  productNavigation?: React.ReactNode;
  navigationMode?: "fixed" | "collapsible";
  navigationCollapsed?: boolean;
  defaultNavigationCollapsed?: boolean;
  onNavigationCollapsedChange?: (collapsed: boolean) => void;
  expandNavigationLabel?: string;
  collapseNavigationLabel?: string;
  direction?: "rtl" | "ltr";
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
  globalNavigation,
  productNavigation,
  navigationMode = "fixed",
  navigationCollapsed,
  defaultNavigationCollapsed = false,
  onNavigationCollapsedChange,
  expandNavigationLabel = "باز کردن ناوبری",
  collapseNavigationLabel = "بستن ناوبری",
  direction,
}) => {
  const navigationId = useId();
  const [uncontrolledCollapsed, setUncontrolledCollapsed] = useState(defaultNavigationCollapsed);
  const collapsible = navigationMode === "collapsible";
  const collapsed = collapsible && (navigationCollapsed ?? uncontrolledCollapsed);
  const content = (
    <>
      {header ? <header className="pageTemplate-header">{header}</header> : null}
      <main className="pageTemplate-body">{children}</main>
      {footer ? <footer className="pageTemplate-footer">{footer}</footer> : null}
    </>
  );
  return (
    <div className={`pageTemplate ${scrollable ? "pageTemplate-scrollable" : ""} ${className ? className : ""}`.trim()} dir={direction}>
      {globalNavigation != null ? <div className="pageTemplate-global">{globalNavigation}</div> : null}
      {productNavigation == null ? content : (
        <div className="pageTemplate-layout">
          <div className="pageTemplate-sidebar" data-collapsed={collapsed}>
            {collapsible ? (
              <button type="button" className="pageTemplate-sidebarToggle" aria-controls={navigationId}
                aria-expanded={!collapsed} onClick={() => {
                  if (navigationCollapsed === undefined) setUncontrolledCollapsed(!collapsed);
                  onNavigationCollapsedChange?.(!collapsed);
                }}>
                {collapsed ? expandNavigationLabel : collapseNavigationLabel}
              </button>
            ) : null}
            <div className="pageTemplate-product" id={navigationId} hidden={collapsed}>{productNavigation}</div>
          </div>
          <div className="pageTemplate-content">{content}</div>
        </div>
      )}
    </div>
  );
};

PageTemplate.displayName = "PageTemplate";

export default PageTemplate;
