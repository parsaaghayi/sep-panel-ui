/**
 * Shared, additive prop contracts for data-driven components.
 *
 * These types are intentionally optional-only so that consuming a component
 * never becomes harder after an upgrade. Every field is opt-in.
 */

/** Result of the async-state derivation used by `useAsyncState`. */
export type AsyncStatus = "content" | "loading" | "error" | "empty";

export type AsyncStateResult = {
  /** Resolved state; precedence is loading > error > empty > content. */
  status: AsyncStatus;
  /** Text that should be announced/shown for the resolved state, if any. */
  message: string | undefined;
  /** True when `loading` is set. */
  isLoading: boolean;
  /** True when `errorMessage` is set and the component is not loading. */
  hasError: boolean;
  /** True when the data set is empty and `emptyText` is provided. */
  isEmpty: boolean;
  /** True when interactions should be blocked (disabled/loading/error). */
  isBlocked: boolean;
};

/**
 * Async props shared by every data-driven component.
 *
 * Components decide how to render the states; the precedence is always
 * `loading > error > empty > content`.
 */
export type AsyncStateProps = {
  /** Replaces the data area with a loading state and blocks interaction. */
  loading?: boolean;
  /** Text announced/rendered while loading. */
  loadingText?: string;
  /** Replaces the data area with an error message and blocks interaction. */
  errorMessage?: string;
  /** Text rendered when the data set is empty and this prop is provided. */
  emptyText?: string;
  /** When provided together with `errorMessage`, renders a retry action. */
  onRetry?: () => void;
  /** Label of the retry action. */
  retryText?: string;
};

/**
 * Field-level messages shared by form controls.
 *
 * Precedence when rendering is `error > success > guidance`.
 */
export type FieldMessageProps = {
  /** Neutral helper text shown below the control. */
  guidMessage?: string;
  /** Positive confirmation text shown below the control. */
  successMessage?: string;
  /** Validation error text; also flips the control to an invalid state. */
  errorMessage?: string;
};

/** Labels that components render internally and may be localised. */
export type LoadingLabels = {
  loadingText?: string;
  retryText?: string;
};
