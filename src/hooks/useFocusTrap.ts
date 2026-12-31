import { useEffect, useRef, type RefObject } from "react";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "area[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "iframe",
  "audio[controls]",
  "video[controls]",
  "[contenteditable]:not([contenteditable='false'])",
  "[tabindex]:not([tabindex='-1'])",
].join(",");

export type UseFocusTrapOptions = {
  /** Element that should receive focus when the trap activates. */
  initialFocusRef?: RefObject<HTMLElement | null>;
  /** Element that should receive focus when the trap deactivates. */
  returnFocusRef?: RefObject<HTMLElement | null>;
  /** Called when Escape is pressed while the trap is active. */
  onEscape?: () => void;
  /** Set to false to keep the trap mounted but inactive. */
  active?: boolean;
};

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
    (element) =>
      !element.matches(":disabled, [tabindex='-1']") &&
      !element.closest("[hidden], [inert], [aria-hidden='true']"),
  );
}

/**
 * Keeps keyboard focus inside the referenced container while `active`.
 *
 * Also restores focus to the previously focused element (or `returnFocusRef`)
 * when the trap deactivates, and reports Escape presses.
 */
export function useFocusTrap<T extends HTMLElement>(
  active: boolean,
  options: UseFocusTrapOptions = {},
) {
  const containerRef = useRef<T>(null);
  const optionsRef = useRef(options);
  optionsRef.current = options;

  useEffect(() => {
    if (!active) return;
    if (typeof document === "undefined") return;
    const container = containerRef.current;
    if (!container) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { initialFocusRef, returnFocusRef, onEscape } = optionsRef.current;

    const focusInitial = () => {
      const preferred = initialFocusRef?.current;
      if (preferred) {
        preferred.focus();
        return;
      }
      const focusables = getFocusable(container);
      if (focusables.length > 0) {
        focusables[0].focus();
      } else if (!container.hasAttribute("tabindex")) {
        container.setAttribute("tabindex", "-1");
        container.focus();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) onEscape?.();
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || event.defaultPrevented) return;

      const focusables = getFocusable(container);
      const portalledFocus = new Map<HTMLElement, HTMLElement[]>();
      for (const panel of document.querySelectorAll<HTMLElement>("[data-sep-focus-anchor]")) {
        const anchorId = panel.dataset.sepFocusAnchor;
        const anchor = anchorId ? document.getElementById(anchorId) : null;
        if (anchor && focusables.includes(anchor) && !container.contains(panel)) {
          const stops = getFocusable(panel);
          if (stops.length) portalledFocus.set(anchor, stops);
        }
      }
      if (portalledFocus.size) {
        const order: HTMLElement[] = [];
        for (const element of focusables) order.push(element, ...(portalledFocus.get(element) ?? []));
        const index = order.indexOf(document.activeElement as HTMLElement);
        if (index >= 0) {
          event.preventDefault();
          order[(index + (event.shiftKey ? -1 : 1) + order.length) % order.length]?.focus();
          return;
        }
      }
      if (focusables.length === 0) {
        event.preventDefault();
        container.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const activeElement = document.activeElement as HTMLElement | null;

      if (event.shiftKey) {
        if (activeElement === first || !container.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeElement === last || !container.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    // The effect runs after mount, so the content is already measurable.
    focusInitial();

    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("keydown", handleEscape);
      const restoreTarget = returnFocusRef?.current ?? previouslyFocused;
      if (restoreTarget && typeof restoreTarget.focus === "function") {
        restoreTarget.focus();
      }
    };
  }, [active]);

  return containerRef;
}

export default useFocusTrap;
