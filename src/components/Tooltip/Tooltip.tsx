import React, { useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "./style.css";
import { useFloatingPosition, type FloatingPlacement } from "../../hooks/useFloatingPosition";

export type TooltipPropsType = {
  /** Tooltip text (the accessible description of the trigger). */
  content: React.ReactNode;
  /** The single trigger element; must forward refs correctly. */
  children: React.ReactElement;
  placement?: FloatingPlacement;
  /** Milliseconds before showing on hover (default 300). */
  delay?: number;
  /** Render in a portal on `<body>` so ancestors' overflow never clips it. */
  portal?: boolean;
  /** Figma: Truncate — single line, clipped with ellipsis (default false). */
  truncate?: boolean;
  /** Figma: Wrap — allow wrapping to multiple lines (default true). */
  wrap?: boolean;
  "aria-label"?: string;
};

/**
 * Hover/focus tooltip (Figma: Tooltip). The trigger gets `aria-describedby`
 * pointing at the tooltip; `portal` escapes scrollable/clipped ancestors.
 * Keyboard: focusing the trigger shows it, Escape hides it.
 */
const Tooltip: React.FC<TooltipPropsType> = ({
  content,
  children,
  placement = "top",
  delay = 300,
  portal = false,
  truncate = false,
  wrap = true,
  "aria-label": ariaLabel,
}) => {
  const [visible, setVisible] = useState(false);
  const anchorRef = useRef<HTMLElement | null>(null);
  const floatingRef = useRef<HTMLDivElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const tooltipId = useId().replace(/:/g, "");

  const floating = useFloatingPosition({
    open: portal && visible,
    anchorRef,
    floatingRef,
    placement,
  });

  const show = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setVisible(true), delay);
  };
  const hide = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setVisible(false);
  };

  const child = React.Children.only(children) as React.ReactElement;
  const childProps = child.props as Record<string, unknown>;

  const trigger = React.cloneElement(child, {
    ref: (node: HTMLElement | null) => {
      anchorRef.current = node;
      const originalRef = (child as React.FunctionComponentElement<unknown>).ref as
        | React.Ref<HTMLElement>
        | undefined;
      if (typeof originalRef === "function") (originalRef as (n: HTMLElement | null) => void)(node);
      else if (originalRef && typeof originalRef === "object")
        (originalRef as React.MutableRefObject<HTMLElement | null>).current = node;
    },
    "aria-describedby": visible ? tooltipId : (childProps["aria-describedby"] as string | undefined),
    "aria-label": (childProps["aria-label"] as string | undefined) ?? ariaLabel,
    onMouseEnter: (event: React.MouseEvent) => {
      (childProps.onMouseEnter as ((e: React.MouseEvent) => void) | undefined)?.(event);
      show();
    },
    onMouseLeave: (event: React.MouseEvent) => {
      (childProps.onMouseLeave as ((e: React.MouseEvent) => void) | undefined)?.(event);
      hide();
    },
    onFocus: (event: React.FocusEvent) => {
      (childProps.onFocus as ((e: React.FocusEvent) => void) | undefined)?.(event);
      show();
    },
    onBlur: (event: React.FocusEvent) => {
      (childProps.onBlur as ((e: React.FocusEvent) => void) | undefined)?.(event);
      hide();
    },
    onKeyDown: (event: React.KeyboardEvent) => {
      (childProps.onKeyDown as ((e: React.KeyboardEvent) => void) | undefined)?.(event);
      if (event.key === "Escape") hide();
    },
  } as Partial<unknown> & Record<string, unknown>);

  const bubble = visible ? (
    <span
      ref={portal ? floatingRef : undefined}
      id={tooltipId}
      role="tooltip"
      className={`tooltip-bubble ${truncate ? "tooltip-truncate" : ""} ${
        wrap ? "tooltip-wrap-text" : "tooltip-nowrap-text"
      }`}
      style={portal ? floating.style : undefined}
      data-portal={portal || undefined}
    >
      {content}
    </span>
  ) : null;

  const wrapStyle: React.CSSProperties | undefined = portal
    ? undefined
    : { position: "relative", display: "inline-flex" };

  return (
    <span className="tooltip-wrap" style={wrapStyle}>
      {trigger}
      {portal && bubble && typeof document !== "undefined"
        ? createPortal(bubble, document.body)
        : bubble}
    </span>
  );
};

Tooltip.displayName = "Tooltip";

export default Tooltip;
