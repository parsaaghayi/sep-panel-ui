import { useCallback, useEffect, useRef, useState, type RefObject } from "react";

export type FloatingPlacement =
  | "auto"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "top"
  | "top-start"
  | "top-end";

export type ResolvedFloatingPlacement = Exclude<FloatingPlacement, "auto">;

export type UseFloatingPositionOptions = {
  /** Whether the floating element is open. */
  open: boolean;
  /** Anchor (trigger/input) element. */
  anchorRef: RefObject<HTMLElement | null>;
  /** Floating (portalled) element, measured after render. */
  floatingRef?: RefObject<HTMLElement | null>;
  /** Requested placement; `auto` flips to whichever side has more room. */
  placement?: FloatingPlacement;
  /** Gap between anchor and floating element, in pixels. */
  offset?: number;
  matchAnchorWidth?: boolean;
  /** Minimum distance from the viewport edges, in pixels. */
  viewportPadding?: number;
  /** Called when the anchor leaves the visible area (caller should close). */
  onAnchorOutOfView?: () => void;
};

export type FloatingPosition = {
  /** Inline style pinning the floating element (`position: fixed`). */
  style: React.CSSProperties;
  /** Resolved placement, for the existing position classes. */
  placement: ResolvedFloatingPlacement;
  /** Recompute manually (e.g. after content height changes). */
  update: () => void;
};

const DEFAULT_OFFSET = 4;
const DEFAULT_VIEWPORT_PADDING = 8;

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), Math.max(min, max));
}

/**
 * Positioning primitive for portalled popovers (menus/calendars rendered
 * outside scrollable ancestors, e.g. a modal body).
 *
 * - Pins the floating element with `position: fixed` relative to the anchor,
 *   honouring the requested alignment (`start`/`end` are logical and follow
 *   the anchor's writing direction, RTL included).
 * - Flips/clamps so the element stays inside the viewport (with padding).
 * - Recomputes on window resize and on scroll in any scrollable ancestor
 *   (capture phase); calls `onAnchorOutOfView` once the anchor is no longer
 *   visible in the viewport, so the caller can close the popover.
 */
export function useFloatingPosition({
  open,
  anchorRef,
  floatingRef,
  placement = "bottom",
  offset = DEFAULT_OFFSET,
  matchAnchorWidth = true,
  viewportPadding = DEFAULT_VIEWPORT_PADDING,
  onAnchorOutOfView,
}: UseFloatingPositionOptions): FloatingPosition {
  const [style, setStyle] = useState<React.CSSProperties>({
    position: "fixed",
    visibility: "hidden",
  });
  const [resolvedPlacement, setResolvedPlacement] = useState<ResolvedFloatingPlacement>(
    placement && placement !== "auto" ? placement : "bottom",
  );
  const outOfViewRef = useRef(false);
  const onOutOfViewRef = useRef(onAnchorOutOfView);
  onOutOfViewRef.current = onAnchorOutOfView;

  const update = useCallback(() => {
    if (typeof window === "undefined") return;
    const anchor = anchorRef.current;
    if (!anchor) return;

    const rect = anchor.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Zero-sized rects (jsdom has no layout) cannot be judged: treat as visible.
    const noLayout = rect.width === 0 && rect.height === 0;
    const anchorVisible =
      noLayout ||
      (rect.bottom > 0 &&
        rect.top < viewportHeight &&
        rect.right > 0 &&
        rect.left < viewportWidth);
    if (!anchorVisible) {
      if (!outOfViewRef.current) {
        outOfViewRef.current = true;
        onOutOfViewRef.current?.();
      }
      return;
    }
    outOfViewRef.current = false;

    const floating = floatingRef?.current;
    const floatingWidth = matchAnchorWidth ? rect.width : floating?.offsetWidth || rect.width;
    const floatingHeight = floating?.offsetHeight || 0;

    const computed = window.getComputedStyle(anchor);
    const direction = computed.direction;
    const isRtl = direction === "rtl";

    let vertical: "top" | "bottom";
    let alignment: "start" | "end" | undefined;
    if (!placement || placement === "auto") {
      vertical = "bottom";
      alignment = undefined;
    } else {
      const [v, a] = placement.split("-") as ["top" | "bottom", "start" | "end" | undefined];
      vertical = v;
      alignment = a;
    }

    if (placement === "auto" || !placement) {
      const spaceBelow = viewportHeight - rect.bottom - offset - viewportPadding;
      const spaceAbove = rect.top - offset - viewportPadding;
      const needed = Math.min(floatingHeight, viewportHeight - viewportPadding * 2);
      if (spaceBelow >= needed) vertical = "bottom";
      else if (spaceAbove >= needed) vertical = "top";
      else vertical = spaceAbove > spaceBelow ? "top" : "bottom";
    }

    const resolved = alignment ? (`${vertical}-${alignment}` as ResolvedFloatingPlacement) : vertical;
    setResolvedPlacement(resolved);

    const availableHeight =
      vertical === "bottom"
        ? viewportHeight - viewportPadding - (rect.bottom + offset)
        : rect.top - offset - viewportPadding;
    const top =
      vertical === "bottom"
        ? rect.bottom + offset
        : rect.top - offset - Math.min(floatingHeight, Math.max(0, availableHeight));

    let left: number;
    if (alignment === "end") {
      left = isRtl ? rect.left : rect.right - floatingWidth;
    } else {
      // "start" (and plain bottom/top) align to the anchor's logical start edge
      left = isRtl ? rect.right - floatingWidth : rect.left;
    }
    left = clamp(left, viewportPadding, viewportWidth - viewportPadding - floatingWidth);

    setStyle((prev) => ({
      ...prev,
      position: "fixed",
      top,
      left,
      width: matchAnchorWidth ? floatingWidth || undefined : undefined,
      maxHeight: Math.max(0, availableHeight),
      visibility: floating ? "visible" : prev.visibility,
      direction: direction as React.CSSProperties["direction"],
      // Inherit the anchor's computed typography so a portalled popover looks
      // identical to its inline counterpart even when the host app scopes its
      // font/theme tokens to a wrapper element (which a portal escapes).
      fontFamily: computed.fontFamily,
      fontSize: computed.fontSize,
      lineHeight: computed.lineHeight,
      fontWeight: computed.fontWeight,
      color: computed.color,
      letterSpacing: computed.letterSpacing,
    }));
  }, [anchorRef, floatingRef, placement, offset, viewportPadding, matchAnchorWidth]);

  useEffect(() => {
    if (!open) return;
    outOfViewRef.current = false;
    update();
    if (typeof window === "undefined") return;
    const frame = window.requestAnimationFrame(update);
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, update]);

  return { style, placement: resolvedPlacement, update };
}

export default useFloatingPosition;
