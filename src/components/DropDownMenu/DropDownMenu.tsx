import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { useFloatingPosition } from "../../hooks/useFloatingPosition";
import "./style.css";
import arrowBottom from "./../../images/arrow-bottom.svg";
import FieldStatus from "../FieldStatus";
import useAsyncState from "../../hooks/useAsyncState";
import useClickOutside from "../../hooks/useClickOutside";
import type { AsyncStateProps } from "../../types/async";

export type DropDownMenuPropsType = AsyncStateProps & {
  label: string;
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  disabled?: boolean;
  openningDirection: "start" | "end";
  children: React.ReactElement;
  /** Base id for the trigger/body wiring. */
  id?: string;
  /** Accessible name for the trigger when `label` is not enough. */
  "aria-label"?: string;
  /** Close on Escape. Defaults to `true`. */
  closeOnEscape?: boolean;
  /** Close when clicking outside. Defaults to `true`. */
  closeOnOutsideClick?: boolean;
  /** Marks the menu content as empty so `emptyText` can render. */
  isEmpty?: boolean;
  portal?: boolean;
};

const DropDownMenu = React.forwardRef<HTMLButtonElement, DropDownMenuPropsType>(({
  label,
  disabled,
  children,
  isOpen,
  setIsOpen,
  openningDirection,
  id,
  "aria-label": ariaLabel,
  closeOnEscape = true,
  closeOnOutsideClick = true,
  loading,
  loadingText,
  errorMessage,
  emptyText,
  onRetry,
  retryText,
  isEmpty = false,
  portal = false,
}, ref) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const portalled = portal && typeof document !== "undefined";
  const floating = useFloatingPosition({
    open: isOpen && portalled,
    anchorRef: triggerRef,
    floatingRef: bodyRef,
    placement: "auto",
    offset: 8,
    onAnchorOutOfView: () => setIsOpen(false),
  });
  const reactId = useId();
  const baseId = id ?? `dropdown-${reactId.replace(/:/g, "")}`;
  const triggerId = `${baseId}-trigger`;
  const bodyId = `${baseId}-body`;

  const asyncState = useAsyncState({
    loading,
    loadingText,
    errorMessage,
    emptyText,
    onRetry,
    retryText,
    isEmpty,
    disabled,
  });

  const close = (restoreFocus = false) => {
    setIsOpen(false);
    if (restoreFocus) triggerRef.current?.focus();
  };

  useClickOutside(containerRef, (event) => {
    if (!bodyRef.current?.contains(event.target as Node)) close(false);
  }, {
    enabled: isOpen && closeOnOutsideClick,
  });

  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;
    if (typeof document === "undefined") return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      const target = event.target as Node;
      if (containerRef.current?.contains(target) || bodyRef.current?.contains(target)) return;
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    };

    document.addEventListener("keydown", handleEscape, true);
    return () => document.removeEventListener("keydown", handleEscape, true);
  }, [isOpen, closeOnEscape, setIsOpen]);

  const toggle = () => {
    if (disabled) return;
    if (isOpen) {
      close(false);
    } else {
      setIsOpen(true);
    }
  };

  const body = isOpen && (
    <div
      ref={bodyRef}
      id={bodyId}
      className={`DropDownMenu-body opened ${openningDirection}`}
      data-portal={portalled || undefined}
      data-sep-focus-anchor={portalled ? triggerId : undefined}
      style={portalled ? { ...floating.style, maxHeight: Math.min(264, Number(floating.style.maxHeight ?? 264)) } : undefined}
      tabIndex={portalled ? -1 : undefined}
      aria-busy={asyncState.isLoading || undefined}
    >
      {asyncState.status === "content" ? children : (
        <div className="DropDownMenu-status">
          <FieldStatus
            kind={asyncState.status === "loading" ? "loading" : asyncState.status === "error" ? "error" : "empty"}
            message={asyncState.message}
            onRetry={asyncState.status === "error" ? onRetry : undefined}
            retryText={retryText}
          />
        </div>
      )}
    </div>
  );
  return (
    <div className="DropDownMenu-container" ref={containerRef} onKeyDown={(event) => {
      if (!isOpen || event.defaultPrevented) return;
      if (closeOnEscape && event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        close(true);
      } else if (portalled && event.key === "Tab" && !event.shiftKey && event.target === triggerRef.current) {
        event.preventDefault();
        bodyRef.current?.focus();
      }
    }}>
      <button
        ref={(node) => {
          triggerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        id={triggerId}
        type="button"
        className={`DropDownMenu-button ${disabled ? "disabled" : ""} ${isOpen ? "opened" : ""}`.trim()}
        disabled={disabled}
        aria-expanded={isOpen}
        aria-controls={isOpen ? bodyId : undefined}
        aria-label={ariaLabel}
        onClick={toggle}
      >
        <span className="DropDownMenu-label">{label}</span>
        <img className="DropDownMenu-arrow" src={arrowBottom} alt="" aria-hidden="true" />
      </button>

      {portalled && body ? createPortal(body, document.body) : body}
    </div>
  );
});

DropDownMenu.displayName = "DropDownMenu";

export default DropDownMenu;
