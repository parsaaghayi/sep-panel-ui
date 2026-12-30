import React, { useId, useRef } from "react";
import "./style.css";
import FieldStatus from "../FieldStatus";
import useAsyncState from "../../hooks/useAsyncState";
import type { AsyncStateProps } from "../../types/async";

export type TabsPropsType = AsyncStateProps & {
  tabTitles: React.ReactNode[];
  selectedTab: number;
  setSelectedTab: (tabNumber: number) => void;
  className?: string;
  /** Base id for tab/tabpanel ids. Derived automatically when omitted. */
  id?: string;
  /** Reading direction used to make arrow keys intuitive. Defaults to `rtl`. */
  direction?: "rtl" | "ltr";
  /** Accessible name for the tablist. */
  ariaLabel?: string;
  /** Indices that cannot be selected or focused. */
  disabledTabs?: number[];
  /**
   * Optional panel content. When provided, the active panel is rendered with
   * `role="tabpanel"`; when omitted the DOM is identical to previous versions.
   */
  panels?: React.ReactNode[];
  /** Stack tabs vertically (Figma: vertical tab list). ArrowUp/Down navigate. */
  orientation?: "horizontal" | "vertical";
};

const Tabs: React.FC<TabsPropsType> = ({
  tabTitles,
  selectedTab,
  setSelectedTab,
  className,
  id,
  direction = "rtl",
  ariaLabel,
  disabledTabs = [],
  panels,
  orientation = "horizontal",
  loading,
  loadingText,
  errorMessage,
  emptyText,
  onRetry,
  retryText,
}) => {
  const reactId = useId();
  const baseId = id ?? `tabs-${reactId.replace(/:/g, "")}`;
  const statusId = `${baseId}-status`;
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const hasPanels = panels !== undefined && panels.length > 0;
  const lastIndex = tabTitles.length - 1;

  const asyncState = useAsyncState({
    loading,
    loadingText,
    errorMessage,
    emptyText,
    onRetry,
    retryText,
    isEmpty: tabTitles.length === 0,
  });

  if (asyncState.status !== "content") {
    return (
      <div
        className={`tabs-container ${className ? className : ""}`.trim()}
        aria-busy={asyncState.isLoading || undefined}
      >
        <FieldStatus
          id={statusId}
          kind={
            asyncState.status === "loading"
              ? "loading"
              : asyncState.status === "error"
                ? "error"
                : "empty"
          }
          message={asyncState.message}
          onRetry={asyncState.status === "error" ? onRetry : undefined}
          retryText={retryText}
        />
      </div>
    );
  }

  const isDisabled = (index: number) => disabledTabs.includes(index);

  const focusTab = (targetIndex: number) => {
    const clamped = Math.min(Math.max(targetIndex, 0), lastIndex);
    setSelectedTab(clamped);
    tabRefs.current[clamped]?.focus();
  };

  const findEnabled = (from: number, step: 1 | -1): number => {
    if (tabTitles.length === 0) return 0;
    let next = from;
    for (let attempt = 0; attempt < tabTitles.length; attempt += 1) {
      next = (next + step + tabTitles.length) % tabTitles.length;
      if (!isDisabled(next)) return next;
    }
    return from;
  };

  const findEdge = (from: number, step: 1 | -1): number => {
    if (!isDisabled(from)) return from;
    return findEnabled(from, step);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    switch (event.key) {
      case "ArrowRight": {
        if (orientation === "vertical") break;
        event.preventDefault();
        focusTab(direction === "rtl" ? findEnabled(index, -1) : findEnabled(index, 1));
        break;
      }
      case "ArrowLeft": {
        if (orientation === "vertical") break;
        event.preventDefault();
        focusTab(direction === "rtl" ? findEnabled(index, 1) : findEnabled(index, -1));
        break;
      }
      case "ArrowDown": {
        if (orientation !== "vertical") break;
        event.preventDefault();
        focusTab(findEnabled(index, 1));
        break;
      }
      case "ArrowUp": {
        if (orientation !== "vertical") break;
        event.preventDefault();
        focusTab(findEnabled(index, -1));
        break;
      }
      case "Home": {
        event.preventDefault();
        focusTab(findEdge(0, 1));
        break;
      }
      case "End": {
        event.preventDefault();
        focusTab(findEdge(lastIndex, -1));
        break;
      }
      default:
        break;
    }
  };

  const activeTab = Math.min(Math.max(selectedTab, 0), lastIndex);

  return (
    <>
      <div
        className={`tabs-container ${orientation === "vertical" ? "tabs-vertical" : ""} ${
          className ? className : ""
        }`.trim()}
      >
        <div
          className="tabs-body"
          role="tablist"
          aria-label={ariaLabel}
          aria-orientation={orientation}
        >
          {tabTitles.map((tab: React.ReactNode, index: number) => {
            const isSelected = selectedTab === index;
            const disabled = isDisabled(index);
            return (
              <button
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                type="button"
                role="tab"
                id={`${baseId}-tab-${index}`}
                className={`tab ${isSelected ? "active" : ""} ${disabled ? "disabled" : ""}`.trim()}
                key={index}
                disabled={disabled}
                aria-selected={isSelected}
                aria-controls={hasPanels && isSelected ? `${baseId}-panel-${index}` : undefined}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => {
                  if (!disabled) setSelectedTab(index);
                }}
                onKeyDown={(event) => handleKeyDown(event, index)}
              >
                {tab}
              </button>
            );
          })}
        </div>
        <div className="tabs-border"></div>
      </div>
      {hasPanels ? (
        <div
          className="tabs-panel"
          role="tabpanel"
          id={`${baseId}-panel-${activeTab}`}
          aria-labelledby={`${baseId}-tab-${activeTab}`}
          tabIndex={0}
        >
          {panels?.[activeTab]}
        </div>
      ) : null}
    </>
  );
};

export default Tabs;
