import { useCallback, useRef, useState } from "react";

export type UseControllableStateOptions<T> = {
  /** Controlled value. When defined, the hook never owns the value. */
  value?: T;
  /** Initial value for the uncontrolled mode. */
  defaultValue: T;
  /** Called on every requested change, controlled or not. */
  onChange?: (next: T) => void;
};

export type SetControllableState<T> = (next: T | ((previous: T) => T)) => void;

/**
 * Standard controlled/uncontrolled state helper.
 *
 * - `value !== undefined` → fully controlled.
 * - otherwise → uncontrolled and internally tracked.
 *
 * `onChange` always fires once with the resolved value, so consumers can keep
 * their existing callbacks while the component supports both modes.
 */
export function useControllableState<T>({
  value,
  defaultValue,
  onChange,
}: UseControllableStateOptions<T>): [T, SetControllableState<T>] {
  const isControlled = value !== undefined;
  const [internalValue, setInternalValue] = useState<T>(defaultValue);
  const valueRef = useRef(value);
  valueRef.current = value;

  const setValue = useCallback<SetControllableState<T>>(
    (next) => {
      const current = isControlled ? (valueRef.current as T) : internalValue;
      const resolved =
        typeof next === "function" ? (next as (previous: T) => T)(current) : next;
      if (!isControlled) {
        setInternalValue(resolved);
      }
      onChange?.(resolved);
    },
    [isControlled, internalValue, onChange],
  );

  return [isControlled ? (value as T) : internalValue, setValue];
}

export default useControllableState;
