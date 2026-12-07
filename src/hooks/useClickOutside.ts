import { useEffect, type RefObject } from "react";

type ClickOutsideEvent = "pointerdown" | "mousedown" | "touchstart" | "click";

export type UseClickOutsideOptions = {
  /** Disable the listener without unmounting the element. */
  enabled?: boolean;
  /** Events that can trigger the handler. Defaults to pointerdown + mousedown. */
  events?: ClickOutsideEvent[];
  /** Also close when focus moves outside of the element. */
  closeOnFocusOut?: boolean;
  /** Related target of the closing event, useful to restore focus. */
  onClose?: (event: Event | FocusEvent) => void;
};

/**
 * Calls `onClose` when a pointer/focus interaction happens outside `ref`.
 * Safe during SSR: listeners are only attached inside an effect.
 */
export function useClickOutside<T extends HTMLElement>(
  ref: RefObject<T | null>,
  onClose: (event: Event | FocusEvent) => void,
  options: UseClickOutsideOptions | boolean = {},
) {
  const normalized: UseClickOutsideOptions =
    typeof options === "boolean" ? { enabled: options } : options;
  const { enabled = true, events = ["pointerdown", "mousedown"], closeOnFocusOut = false } =
    normalized;

  useEffect(() => {
    if (!enabled) return;
    if (typeof document === "undefined") return;

    const handlePointer = (event: Event) => {
      const element = ref.current;
      if (!element) return;
      const target = event.target as Node | null;
      if (target && !element.contains(target)) {
        onClose(event);
      }
    };

    const handleFocusOut = (event: FocusEvent) => {
      const element = ref.current;
      if (!element) return;
      const next = event.relatedTarget as Node | null;
      if (next && !element.contains(next)) {
        onClose(event);
      }
    };

    events.forEach((eventName) => document.addEventListener(eventName, handlePointer, true));
    if (closeOnFocusOut) {
      document.addEventListener("focusin", handleFocusOut, true);
    }

    return () => {
      events.forEach((eventName) => document.removeEventListener(eventName, handlePointer, true));
      if (closeOnFocusOut) {
        document.removeEventListener("focusin", handleFocusOut, true);
      }
    };
  }, [ref, onClose, enabled, closeOnFocusOut, events]);
}

export default useClickOutside;
