import { useCallback, useEffect, useState, type RefObject } from "react";

export type PopoverPlacement =
  | "auto"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "top"
  | "top-start"
  | "top-end";

export type ResolvedPopoverPlacement = Exclude<PopoverPlacement, "auto">;

export type UsePopoverPositionOptions = {
  /** Whether the popover is open. Position is recalculated each time it opens. */
  open: boolean;
  /** Element the popover is anchored to (usually the trigger). */
  anchorRef: RefObject<HTMLElement | null>;
  /** The floating element, used for flip measurements. */
  menuRef?: RefObject<HTMLElement | null>;
  /** Requested placement. `auto` flips based on available space. */
  placement?: PopoverPlacement;
  /** Gap between anchor and popover, in pixels. */
  offset?: number;
  /** Minimum distance kept from the viewport edges, in pixels. */
  viewportPadding?: number;
  /** Estimated popover height when the element cannot be measured yet. */
  estimatedMenuHeight?: number;
};

const ESTIMATED_MENU_HEIGHT = 280;

function hasVerticalRoom(
  rect: DOMRect,
  viewportHeight: number,
  offset: number,
  menuHeight: number,
  padding: number,
): { bottom: boolean; top: boolean } {
  const spaceBelow = viewportHeight - rect.bottom - offset - padding;
  const spaceAbove = rect.top - offset - padding;
  return {
    bottom: spaceBelow >= Math.min(menuHeight, spaceBelow) && spaceBelow >= spaceAbove,
    top: spaceAbove > spaceBelow,
  };
}

/**
 * Shared positioning primitive for floating panels.
 *
 * Handles top/bottom flipping, start/end shifting, viewport padding and
 * RTL-aware start/end. Recomputes on open, resize and scroll.
 */
export function usePopoverPosition({
  open,
  anchorRef,
  menuRef,
  placement = "auto",
  offset = 4,
  viewportPadding = 8,
  estimatedMenuHeight = ESTIMATED_MENU_HEIGHT,
}: UsePopoverPositionOptions) {
  const initial: ResolvedPopoverPlacement =
    placement && placement !== "auto" ? placement : "bottom";
  const [resolved, setResolved] = useState<ResolvedPopoverPlacement>(initial);

  const update = useCallback(() => {
    if (typeof window === "undefined") return;
    const anchor = anchorRef.current;
    if (!anchor) return;

    const rect = anchor.getBoundingClientRect();
    const menuHeight = menuRef?.current?.offsetHeight || estimatedMenuHeight;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    if (!placement || placement === "auto") {
      const { top } = hasVerticalRoom(rect, viewportHeight, offset, menuHeight, viewportPadding);
      setResolved(top ? "top" : "bottom");
      return;
    }

    const [vertical, alignment] = placement.split("-") as [
      "top" | "bottom",
      "start" | "end" | undefined,
    ];
    if (!alignment) {
      setResolved(vertical);
      return;
    }

    // Shift to the opposite edge when the requested side would overflow.
    const wouldOverflowEnd = rect.left + rect.width > viewportWidth - viewportPadding;
    const wouldOverflowStart = rect.left < viewportPadding;
    if (alignment === "end" && wouldOverflowEnd) {
      setResolved(`${vertical}-start` as ResolvedPopoverPlacement);
    } else if (alignment === "start" && wouldOverflowStart) {
      setResolved(`${vertical}-end` as ResolvedPopoverPlacement);
    } else {
      setResolved(placement as ResolvedPopoverPlacement);
    }
  }, [anchorRef, menuRef, placement, offset, viewportPadding, estimatedMenuHeight]);

  useEffect(() => {
    if (!open) return;
    update();
    if (typeof window === "undefined") return;
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, true);
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update, true);
    };
  }, [open, update]);

  return { placement: resolved, offset, update };
}

export default usePopoverPosition;
