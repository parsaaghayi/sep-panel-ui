import React from "react";
import "./style.css";
import infoIcon from "./../../images/info.svg";
import successIcon from "./../../images/success.svg";
import errorIcon from "./../../images/error.svg";
import Spinner from "../Spinner";

export type FieldStatusKind = "loading" | "error" | "empty" | "guidance" | "success";

/** Localisable strings rendered by FieldStatus itself. */
export type FieldStatusLabels = {
  /** Text of the retry button shown for `kind="error"` with an `onRetry`. */
  retry: string;
};

/** Built-in Persian defaults; spread and translate to localise. */
export const defaultFieldStatusLabels: FieldStatusLabels = {
  retry: "تلاش مجدد",
};

export type FieldStatusPropsType = {
  /** Visual + semantic variant of the message. */
  kind: FieldStatusKind;
  /** Message content. Rendered as-is so it can contain links or `<strong>`. */
  message?: React.ReactNode;
  /** Stable id used by `aria-describedby` on the control. */
  id?: string;
  className?: string;
  /** Only announce through a live region; visually hidden. */
  srOnly?: boolean;
  /** Renders a retry button when `kind` is `error`. */
  onRetry?: () => void;
  /** Explicit retry button text. Takes precedence over `labels.retry`. */
  retryText?: string;
  /** Partial label overrides; omitted fields use `defaultFieldStatusLabels`. */
  labels?: Partial<FieldStatusLabels>;
  /** Icons are decorative by default; disable to render text only. */
  showIcon?: boolean;
};

const ICONS: Partial<Record<FieldStatusKind, string>> = {
  error: errorIcon,
  success: successIcon,
  guidance: infoIcon,
};

/**
 * Accessible status/validation message for a form field.
 *
 * `error` uses `role="alert"` (assertive); everything else uses a polite
 * `role="status"`. The message is never focusable, so it cannot steal focus
 * from the control it describes.
 */
const FieldStatus: React.FC<FieldStatusPropsType> = ({
  kind,
  message,
  id,
  className,
  srOnly = false,
  onRetry,
  retryText,
  labels,
  showIcon = true,
}) => {
  const resolvedRetryText =
    retryText ?? labels?.retry ?? defaultFieldStatusLabels.retry;
  const hasMessage = message !== undefined && message !== null && message !== "";
  if (!hasMessage && kind !== "loading") return null;

  const isError = kind === "error";
  const icon = ICONS[kind];
  const classes = [
    "fieldStatus",
    `fieldStatus-${kind}`,
    srOnly ? "fieldStatus-srOnly" : "",
    className ? className : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      id={id}
      className={classes}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      {showIcon ? (
        kind === "loading" ? (
          <Spinner size="sm" className="fieldStatus-spinner" />
        ) : icon ? (
          <img className="fieldStatus-icon" src={icon} alt="" aria-hidden="true" />
        ) : null
      ) : null}
      {hasMessage ? <span className="fieldStatus-message">{message}</span> : null}
      {isError && onRetry ? (
        <button type="button" className="fieldStatus-retry" onClick={onRetry}>
          {resolvedRetryText}
        </button>
      ) : null}
    </div>
  );
};

export default FieldStatus;
