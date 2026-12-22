import * as React from "react";

/** Text direction for an input's value or placeholder. */
export type InputDirection = "ltr" | "rtl";

/**
 * Resolves decoupled value/placeholder directions. Each falls back to the
 * shared `direction` prop, so existing single-direction usages are unchanged.
 */
export function resolveInputDirections(
  direction: InputDirection | undefined,
  valueDirection: InputDirection | undefined,
  placeholderDirection: InputDirection | undefined,
): {
  valueDirection: InputDirection | undefined;
  placeholderDirection: InputDirection | undefined;
} {
  return {
    valueDirection: valueDirection ?? direction,
    placeholderDirection: placeholderDirection ?? direction,
  };
}

/** True when a prefix/suffix ReactNode should actually render. */
export function hasAdornment(node: React.ReactNode): boolean {
  return node !== undefined && node !== null && node !== "" && node !== false;
}

/**
 * Whether the automatic character counter should render: only for a finite
 * positive `maxLength`, unless opted out via `showCharacterCounter={false}`
 * or superseded by an explicit `suffix`.
 */
export function shouldShowCharacterCounter(
  maxLength: number | undefined,
  showCharacterCounter: boolean | undefined,
  suffix: React.ReactNode,
): boolean {
  if (typeof maxLength !== "number" || !Number.isFinite(maxLength) || maxLength <= 0) return false;
  if (showCharacterCounter === false) return false;
  if (hasAdornment(suffix)) return false;
  return true;
}

export interface CharacterCounterProps {
  /** Length of the raw (unformatted) value, as handed to onChange. Grouping separators are display-only and never counted. */
  currentLength: number;
  maxLength: number;
  /** Component-specific counter class/es, e.g. "textField-characterCounter". */
  className?: string;
}

/**
 * Decorative "{current}/{max}" counter rendered at the logical end of an
 * input. `aria-hidden` because the native `maxLength` attribute already
 * conveys the limit to assistive tech. Width is pinned to the digit count
 * of `maxLength` (tabular numerals) so it never jitters as digits change.
 */
export function CharacterCounter({ currentLength, maxLength, className }: CharacterCounterProps) {
  const digits = String(Math.floor(maxLength)).length;
  const current = Math.min(Math.max(0, Math.floor(currentLength)), Math.floor(maxLength));
  return (
    <span
      aria-hidden="true"
      data-character-counter="true"
      className={`sep-characterCounter characterCounter${className ? ` ${className}` : ""}`}
      style={{ minWidth: `${digits * 2 + 1}ch` }}
    >
      {current}/{Math.floor(maxLength)}
    </span>
  );
}
