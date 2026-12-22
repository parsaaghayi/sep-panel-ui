import React, { useId, useState } from "react";
import "./style.css";
import arrowRight from "./../../images/arrow-right.svg";
import arrowLeft from "./../../images/arrow-left.svg";
import {
  CharacterCounter,
  hasAdornment,
  resolveInputDirections,
  shouldShowCharacterCounter,
  type InputDirection,
} from "../shared/inputEnhancements";

export type PageItem = number | "ellipsis";

export type PaginationLabels = {
  /** Accessible name of the whole navigation landmark. */
  pagination?: string;
  /** Accessible name of the previous button. */
  prev?: string;
  /** Accessible name of the next button. */
  next?: string;
  /** Placeholder/accessible name of the go-to-page input. */
  gotoPlaceholder?: string;
  /** Label of the go-to-page button. */
  gotoButton?: string;
  /** Prefix announced for each page button, e.g. "صفحه". */
  page?: string;
  /** Announced while `loading` is true. */
  loading?: string;
};

export type PaginationPropsType = {
  currentPage: number;
  totalPage: number;
  className?: string;
  setPageNumber?: (pageNumber: number) => void;
  direction: "rtl" | "ltr";
  /** Direction of the go-to-page input's value. Falls back to `direction`. */
  valueDirection?: InputDirection;
  /** Direction of the go-to-page input's placeholder. Falls back to `direction`. */
  placeholderDirection?: InputDirection;
  /** Static decoration inside the go-to-page box at its logical start. */
  prefix?: React.ReactNode;
  /** Static decoration inside the go-to-page box at its logical end. Wins over the counter. */
  suffix?: React.ReactNode;
  /** When set, enables `maxLength` on the go-to-page input plus its automatic counter. */
  maxLength?: number;
  /** Opt out of the automatic character counter (default: true when `maxLength` is set). */
  showCharacterCounter?: boolean;
  /** Blocks every interaction while page data is loading. */
  loading?: boolean;
  /** Blocks every interaction (without showing a loading message). */
  disabled?: boolean;
  loadingText?: string;
  /** Localised strings; Persian defaults preserve previous behaviour. */
  labels?: PaginationLabels;
};

export const defaultPaginationLabels: Required<PaginationLabels> = {
  pagination: "صفحه‌بندی",
  prev: "صفحه قبل",
  next: "صفحه بعد",
  gotoPlaceholder: "رفتن به صفحه",
  gotoButton: "برو",
  page: "صفحه",
  loading: "در حال بارگذاری...",
};

/**
 * Pure page-window calculation.
 *
 * Kept separate from rendering so the edge cases can be unit-tested and the
 * component no longer needs a branching JSX tree per page count.
 */
export function getPageItems(currentPage: number, totalPage: number): PageItem[] {
  const total = Math.floor(Number(totalPage));
  if (!Number.isFinite(total) || total <= 0) return [];
  const current = Math.min(Math.max(Math.floor(Number(currentPage)) || 1, 1), total);

  if (total <= 6) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  if (current === 1) return [1, 2, 3, "ellipsis", total - 1, total];
  if (current === 2 || current === 3) return [1, 2, 3, 4, "ellipsis", total - 1, total];
  if (current === total - 2) {
    return [1, 2, 3, "ellipsis", total - 3, total - 2, total - 1, total];
  }
  if (current === total - 1) {
    return [1, 2, 3, "ellipsis", total - 2, total - 1, total];
  }
  if (current === total) {
    return [1, 2, 3, "ellipsis", total - 1, total];
  }

  const items: PageItem[] = [1, 2, "ellipsis", current - 1, current, current + 1];
  if (current !== total - 3) items.push("ellipsis");
  items.push(total - 1, total);
  return items;
}

const Pagination = React.forwardRef<HTMLElement, PaginationPropsType>(({
  currentPage,
  totalPage,
  className,
  setPageNumber,
  direction,
  valueDirection,
  placeholderDirection,
  prefix,
  suffix,
  maxLength,
  showCharacterCounter,
  loading = false,
  disabled = false,
  loadingText,
  labels,
}, ref) => {
  const mergedLabels = { ...defaultPaginationLabels, ...labels };
  const [gotoValue, setGotoValue] = useState("");
  const inputId = useId();
  const isInteractive = !disabled && !loading;

  const setPageNumberFunc = (value: number) => {
    if (!isInteractive) return;
    if (
      value <= totalPage &&
      value > 0 &&
      setPageNumber != undefined &&
      Number(currentPage) !== Number(value)
    ) {
      setPageNumber(value);
    }
  };

  const submitGoto = () => {
    const value = Number(gotoValue);
    if (Number.isFinite(value) && value > 0 && value <= totalPage) {
      setPageNumberFunc(value);
      setGotoValue("");
    }
  };

  if (!(Number(currentPage) > 0)) return null;

  const pageItems = getPageItems(currentPage, totalPage);
  const isFirst = Number(currentPage) <= 1;
  const isLast = Number(currentPage) >= Number(totalPage) || Number(totalPage) <= 0;
  const {
    valueDirection: resolvedValueDirection,
    placeholderDirection: resolvedPlaceholderDirection,
  } = resolveInputDirections(direction, valueDirection, placeholderDirection);
  const showCounter = shouldShowCharacterCounter(maxLength, showCharacterCounter, suffix);
  const prevIcon = direction === "rtl" ? arrowRight : arrowLeft;
  const nextIcon = direction === "rtl" ? arrowLeft : arrowRight;

  return (
    <nav
      ref={ref}
      className={`paginationParent select-none ${className ? className : ""}`.trim()}
      style={{ direction }}
      aria-label={mergedLabels.pagination}
      aria-busy={loading || undefined}
    >
      <button
        type="button"
        className={`prev ${isFirst || !isInteractive ? "disable" : ""}`.trim()}
        onClick={() => setPageNumberFunc(currentPage - 1)}
        disabled={isFirst || !isInteractive}
        aria-label={mergedLabels.prev}
      >
        <img src={prevIcon} alt="" aria-hidden="true" />
      </button>

      {pageItems.map((item, index) =>
        item === "ellipsis" ? (
          <span
            key={`ellipsis-${index}`}
            className="paginationNumber betweenPages"
            aria-hidden="true"
          >
            ...
          </span>
        ) : (
          <button
            type="button"
            key={`page-${item}`}
            className={`paginationNumber ${item === Number(currentPage) ? "currentPage" : ""}`.trim()}
            onClick={() => setPageNumberFunc(item)}
            disabled={!isInteractive || item === Number(currentPage)}
            aria-current={item === Number(currentPage) ? "page" : undefined}
            aria-label={`${mergedLabels.page} ${item}`}
          >
            {item}
          </button>
        ),
      )}

      <button
        type="button"
        className={`next ${isLast || !isInteractive ? "disable" : ""}`.trim()}
        onClick={() => setPageNumberFunc(currentPage + 1)}
        disabled={isLast || !isInteractive}
        aria-label={mergedLabels.next}
      >
        <img src={nextIcon} alt="" aria-hidden="true" />
      </button>

      <div
        className={`paginationGotoBox ${
          resolvedPlaceholderDirection
            ? `pagination-placeholder-${resolvedPlaceholderDirection} pagination-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
            : ""
        } ${resolvedValueDirection ? `pagination-value-${resolvedValueDirection}` : ""}`}
        data-value-direction={resolvedValueDirection}
        data-placeholder-direction={resolvedPlaceholderDirection}
      >
        <label className="paginationGotoLabel" htmlFor={inputId}>
          {mergedLabels.gotoPlaceholder}
        </label>
        {hasAdornment(prefix) && (
          <span aria-hidden="true" className="pagination-prefix sep-input-prefix">
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          type="number"
          min={1}
          max={totalPage}
          maxLength={maxLength}
          placeholder={mergedLabels.gotoPlaceholder}
          className="paginationGotoInput"
          dir={resolvedValueDirection}
          data-value-direction={resolvedValueDirection}
          data-placeholder-direction={resolvedPlaceholderDirection}
          style={{
            direction: resolvedValueDirection,
            ...(resolvedValueDirection ? { textAlign: "start" as const } : {}),
          }}
          value={gotoValue}
          disabled={!isInteractive}
          onChange={(event) => setGotoValue(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault();
              submitGoto();
            }
          }}
        />
        {hasAdornment(suffix) ? (
          <span aria-hidden="true" className="pagination-suffix sep-input-suffix">
            {suffix}
          </span>
        ) : showCounter && maxLength !== undefined ? (
          <CharacterCounter
            currentLength={gotoValue.length}
            maxLength={maxLength}
            className="pagination-characterCounter pagination-charCounter"
          />
        ) : null}
        <button
          type="button"
          className="paginationGotoButton"
          onClick={submitGoto}
          disabled={!isInteractive}
        >
          {mergedLabels.gotoButton}
        </button>
      </div>

      {loading ? (
        <span className="pagination-status sr-only" role="status" aria-live="polite">
          {loadingText ?? mergedLabels.loading}
        </span>
      ) : null}
    </nav>
  );
});

Pagination.displayName = "Pagination";

export default Pagination;
