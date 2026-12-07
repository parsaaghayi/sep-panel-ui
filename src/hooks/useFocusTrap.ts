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
    (element) => !element.hasAttribute("disabled") && element.getAttribute("aria-hidden") !== "true",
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

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onEscape?.();
        return;
      }
      if (event.key !== "Tab") return;

      const focusables = getFocusable(container);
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

    // Defer initial focus so the dialog content is mounted and measurable.
    const frame =
      typeof requestAnimationFrame === "function"
        ? requestAnimationFrame(focusInitial)
        : (focusInitial(), 0);

    document.addEventListener("keydown", handleKeyDown, true);

    return () => {
      if (typeof cancelAnimationFrame === "function") cancelAnimationFrame(frame);
      document.removeEventListener("keydown", handleKeyDown, true);
      const restoreTarget = returnFocusRef?.current ?? previouslyFocused;
      if (restoreTarget && typeof restoreTarget.focus === "function") {
        restoreTarget.focus();
      }
    };
  }, [active]);

  return containerRef;
}

export default useFocusTrap;
