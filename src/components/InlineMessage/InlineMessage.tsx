import React, { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFloatingPosition } from "../../hooks/useFloatingPosition";
import Info from "../../images/figma-icons/flag/flag-info.svg";
import Confirmation from "../../images/figma-icons/flag/flag-success.svg";
import Warning from "../../images/figma-icons/flag/flag-warning.svg";
import ErrorIcon from "../../images/figma-icons/flag/flag-error.svg";
import Connectivity from "../../images/figma-icons/global/unlink.svg";
import "./style.css";

export type InlineMessageKind = "info" | "confirmation" | "error" | "warning" | "connectivity";

export type InlineMessagePropsType = {
  kind?: InlineMessageKind;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  icon?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  portal?: boolean;
  direction?: "rtl" | "ltr";
  className?: string;
};

const icons: Partial<Record<InlineMessageKind, string>> = {
  info: Info,
  confirmation: Confirmation,
  error: ErrorIcon,
  warning: Warning,
  connectivity: Connectivity,
};

const InlineMessage: React.FC<InlineMessagePropsType> = ({
  kind = "info",
  title,
  description,
  children,
  icon,
  open,
  defaultOpen = false,
  onOpenChange,
  portal = false,
  direction,
  className,
}) => {
  const id = useId();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const expanded = open ?? internalOpen;
  const changeOpen = React.useCallback(
    (next: boolean) => {
      if (open === undefined) setInternalOpen(next);
      onOpenChange?.(next);
    },
    [open, onOpenChange],
  );
  const close = React.useCallback(() => changeOpen(false), [changeOpen]);
  const floating = useFloatingPosition({
    open: expanded && portal,
    anchorRef: triggerRef,
    floatingRef: panelRef,
    placement: "auto",
    matchAnchorWidth: false,
    onAnchorOutOfView: close,
  });

  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!triggerRef.current?.contains(target) && !panelRef.current?.contains(target)) close();
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [expanded, close]);

  const portalled = portal && typeof document !== "undefined";
  const panel = expanded && (
    <div
      ref={panelRef}
      id={`${id}-panel`}
      role="dialog"
      aria-labelledby={`${id}-trigger`}
      data-sep-focus-anchor={portalled ? `${id}-trigger` : undefined}
      className={`inlineMessage-panel${portalled ? " inlineMessage-panel-portalled" : ""}`}
      dir={direction}
      style={portalled ? floating.style : undefined}
      tabIndex={portalled ? -1 : undefined}
    >
      {children}
    </div>
  );
  const artwork = icons[kind];

  return (
    <div
      className={`inlineMessage inlineMessage-${kind} ${className ?? ""}`.trim()}
      dir={direction}
      onKeyDown={(event) => {
        if (!expanded || event.defaultPrevented) return;
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          close();
          triggerRef.current?.focus();
        } else if (
          portalled &&
          expanded &&
          event.key === "Tab" &&
          !event.shiftKey &&
          event.target === triggerRef.current
        ) {
          event.preventDefault();
          panelRef.current?.focus();
        }
      }}
    >
      <button
        ref={triggerRef}
        id={`${id}-trigger`}
        type="button"
        className="inlineMessage-trigger"
        aria-haspopup="dialog"
        aria-expanded={expanded}
        aria-controls={expanded ? `${id}-panel` : undefined}
        aria-describedby={description ? `${id}-description` : undefined}
        onClick={() => changeOpen(!expanded)}
      >
        {icon !== null && icon !== false && (icon !== undefined || artwork) ? (
          <span className="inlineMessage-icon" aria-hidden="true">
            {icon === undefined ? <img src={artwork} width={16} height={16} alt="" /> : icon}
          </span>
        ) : null}
        {title}
      </button>
      {description ? (
        <span id={`${id}-description`} className="inlineMessage-description">
          {description}
        </span>
      ) : null}
      {portalled && panel ? createPortal(panel, document.body) : panel}
    </div>
  );
};

export default InlineMessage;
