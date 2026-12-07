import type { AsyncStateProps, AsyncStateResult, AsyncStatus } from "../types/async";

export type UseAsyncStateOptions = AsyncStateProps & {
  /** Whether the underlying data set is empty. Defaults to `false`. */
  isEmpty?: boolean;
  /** Whether the control is disabled. Disabled blocks interaction but wins no status. */
  disabled?: boolean;
  /** Fallback text used while loading when `loadingText` is not provided. */
  defaultLoadingText?: string;
};

/**
 * Pure derivation of the async UI state.
 *
 * Precedence matches SelectInput: `loading > error > empty > content`.
 * No fetching, polling or retrying happens here; the hook only normalises the
 * props so every component renders the same states the same way.
 */
export function useAsyncState({
  loading,
  loadingText,
  errorMessage,
  emptyText,
  onRetry,
  isEmpty = false,
  disabled = false,
  defaultLoadingText = "در حال بارگذاری...",
}: UseAsyncStateOptions): AsyncStateResult {
  const isLoading = Boolean(loading);
  const hasError = !isLoading && Boolean(errorMessage);
  const showEmpty = !isLoading && !hasError && isEmpty && emptyText != null;
  const canRetry = hasError && typeof onRetry === "function";

  let status: AsyncStatus = "content";
  if (isLoading) status = "loading";
  else if (canRetry || hasError) status = "error";
  else if (showEmpty) status = "empty";

  const message =
    status === "loading"
      ? (loadingText ?? defaultLoadingText)
      : status === "error"
        ? errorMessage
        : status === "empty"
          ? emptyText
          : undefined;

  return {
    status,
    message,
    isLoading,
    hasError,
    isEmpty: showEmpty,
    isBlocked: Boolean(disabled) || isLoading || hasError,
  };
}

export default useAsyncState;
