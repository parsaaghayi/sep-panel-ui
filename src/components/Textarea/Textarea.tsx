import React, { useEffect, useId, useRef, useState } from "react";
import "./style.css";
import Info from "./../../images/info.svg";
import Success from "./../../images/success.svg";
import Error from "./../../images/error.svg";
import {
  CharacterCounter,
  hasAdornment,
  resolveInputDirections,
  shouldShowCharacterCounter,
  type InputDirection,
} from "../shared/inputEnhancements";

export type { InputDirection };
export type TextareaSize = "sm" | "md" | "lg";
export type TextareaVariant = "outlined" | "filled" | "standard";
export type TextareaColor = "primary" | "secondary" | "error" | "warning" | "success";

/**
 * Multiline text field sharing TextField's visual system and enhancement
 * props: adornments, decoupled value/placeholder direction, and the automatic
 * character counter for `maxLength`.
 */
export type TextareaPropsType = {
  id: string;
  /** Label content; any ReactNode. */
  label?: React.ReactNode;
  /** Persistent description below the field (guidance styling, aria-describedby). */
  hint?: React.ReactNode;
  className?: string;
  placeholder?: string;
  name?: string;
  value?: string;
  /** Same signature as TextField's onChange (accepts a state setter). */
  onChange: React.Dispatch<React.SetStateAction<string>> | ((value: string) => void);
  /** Default direction for both value and placeholder. */
  direction?: "rtl" | "ltr";
  /** Direction of the entered value. Falls back to `direction`. */
  valueDirection?: InputDirection;
  /** Direction of the placeholder, independent of the value. Falls back to `direction`. */
  placeholderDirection?: InputDirection;
  /** Static decoration inside the box at the logical start. */
  prefix?: React.ReactNode;
  /** Static decoration inside the box at the logical end. Wins over the counter. */
  suffix?: React.ReactNode;
  guidMessage?: string;
  successMessage?: string;
  errorMessage?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  maxLength?: number;
  /** Opt out of the automatic "{current}/{maxLength}" counter (default true with maxLength). */
  showCharacterCounter?: boolean;
  minLength?: number;
  rows?: number;
  /** Grow the textarea with its content instead of scrolling. */
  autosize?: boolean;
  autoFocus?: boolean;
  tabIndex?: number;
  size?: TextareaSize;
  variant?: TextareaVariant;
  color?: TextareaColor;
  fullWidth?: boolean;
  onFocus?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLTextAreaElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onKeyUp?: (e: React.KeyboardEvent<HTMLTextAreaElement>) => void;
  onPaste?: (e: React.ClipboardEvent<HTMLTextAreaElement>) => void;
  "aria-label"?: string;
  "aria-describedby"?: string;
  role?: string;
};

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaPropsType>(function Textarea(
  {
    id,
    label,
    hint,
    className,
    placeholder,
    name,
    value,
    onChange,
    direction,
    valueDirection,
    placeholderDirection,
    prefix,
    suffix,
    guidMessage,
    successMessage,
    errorMessage,
    disabled,
    readOnly,
    required,
    maxLength,
    showCharacterCounter,
    minLength,
    rows = 4,
    autosize = false,
    autoFocus,
    tabIndex,
    size = "md",
    variant = "outlined",
    color = "primary",
    fullWidth = false,
    onFocus,
    onBlur,
    onKeyDown,
    onKeyUp,
    onPaste,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedby,
    role,
  },
  forwardedRef,
) {
  const reactId = useId();
  const baseId = id ?? `textarea-${reactId.replace(/:/g, "")}`;
  const hintId = `${baseId}-hint`;
  const guidanceId = `${baseId}-guidance`;
  const successId = `${baseId}-success`;
  const errorId = `${baseId}-error`;

  const {
    valueDirection: resolvedValueDirection,
    placeholderDirection: resolvedPlaceholderDirection,
  } = resolveInputDirections(direction, valueDirection, placeholderDirection);
  const showCounter = shouldShowCharacterCounter(maxLength, showCharacterCounter, suffix);

  const [internalValue, setInternalValue] = useState<string>(value ?? "");
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setInternalValue(value ?? "");
  }, [value]);

  useEffect(() => {
    if (!autosize || !textareaRef.current) return;
    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
  }, [autosize, internalValue]);

  const setTextareaRef = (element: HTMLTextAreaElement | null) => {
    textareaRef.current = element;
    if (typeof forwardedRef === "function") forwardedRef(element);
    else if (forwardedRef) forwardedRef.current = element;
  };

  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInternalValue(event.target.value);
    (onChange as (value: string) => void)(event.target.value);
  };

  const currentErrorMessage = errorMessage;
  const isShowingError = Boolean(currentErrorMessage);
  const activeMessageKind = isShowingError
    ? "error"
    : successMessage
      ? "success"
      : guidMessage
        ? "guidance"
        : null;
  const activeMessageId =
    activeMessageKind === "error"
      ? errorId
      : activeMessageKind === "success"
        ? successId
        : activeMessageKind === "guidance"
          ? guidanceId
          : undefined;
  const describedBy =
    [ariaDescribedby, hint ? hintId : undefined, activeMessageId].filter(Boolean).join(" ") ||
    undefined;

  return (
    <div
      className={`textarea-container ${fullWidth ? "textarea-fullWidth" : ""} textarea-${size} textarea-${variant} textarea-${color} ${
        resolvedPlaceholderDirection
          ? `textarea-placeholder-${resolvedPlaceholderDirection} textarea-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
          : ""
      } ${resolvedValueDirection ? `textarea-value-${resolvedValueDirection}` : ""}`}
      data-value-direction={resolvedValueDirection}
      data-placeholder-direction={resolvedPlaceholderDirection}
    >
      {label ? (
        <label htmlFor={baseId} className="textarea-label">
          {label}
          {required && <span className="textarea-required"> *</span>}
        </label>
      ) : null}
      <div
        className={`textarea-input ${isShowingError ? "errorMessage" : ""} ${disabled ? "disabled" : ""} ${isFocused ? "focused" : ""} ${readOnly ? "readOnly" : ""} ${
          resolvedPlaceholderDirection
            ? `textarea-placeholder-${resolvedPlaceholderDirection} textarea-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
            : ""
        }`}
        data-value-direction={resolvedValueDirection}
        data-placeholder-direction={resolvedPlaceholderDirection}
        dir={resolvedValueDirection}
        onClick={() => {
          if (!disabled && !readOnly) textareaRef.current?.focus();
        }}
      >
        {hasAdornment(prefix) && (
          <span aria-hidden="true" className="textarea-prefix sep-input-prefix">
            {prefix}
          </span>
        )}
        <textarea
          ref={setTextareaRef}
          className={`textarea-inputElement ${className ? className : ""}`}
          id={baseId}
          name={name}
          placeholder={placeholder ?? ""}
          dir={resolvedValueDirection}
          data-value-direction={resolvedValueDirection}
          data-placeholder-direction={resolvedPlaceholderDirection}
          style={{
            direction: resolvedValueDirection,
            ...(resolvedValueDirection ? { textAlign: "start" as const } : {}),
          }}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          value={internalValue}
          maxLength={maxLength}
          minLength={minLength}
          rows={autosize ? 1 : rows}
          autoFocus={autoFocus}
          tabIndex={tabIndex}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={isShowingError || undefined}
          aria-errormessage={isShowingError ? errorId : undefined}
          role={role}
          onChange={handleChange}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          onKeyDown={onKeyDown}
          onKeyUp={onKeyUp}
          onPaste={onPaste}
        />
        {hasAdornment(suffix) ? (
          <span aria-hidden="true" className="textarea-suffix sep-input-suffix">
            {suffix}
          </span>
        ) : showCounter && maxLength !== undefined ? (
          <CharacterCounter
            currentLength={internalValue.length}
            maxLength={maxLength}
            className="textarea-characterCounter textarea-charCounter"
          />
        ) : null}
      </div>

      {hint ? (
        <p className="textarea-hint" id={hintId}>
          {hint}
        </p>
      ) : null}

      {activeMessageKind ? (
        <div
          className="textarea-message"
          role={isShowingError ? "alert" : undefined}
          aria-live={isShowingError ? "assertive" : undefined}
          aria-atomic={isShowingError ? "true" : undefined}
        >
          {activeMessageKind === "error" ? (
            <img className="textarea-errorIcon" src={Error} alt="" aria-hidden="true" />
          ) : activeMessageKind === "success" ? (
            <img className="textarea-successIcon" src={Success} alt="" aria-hidden="true" />
          ) : (
            <img className="textarea-guidIcon" src={Info} alt="" aria-hidden="true" />
          )}
          {activeMessageKind === "error" ? (
            <p className="textarea-errorMessage" id={errorId}>
              {currentErrorMessage}
            </p>
          ) : activeMessageKind === "success" ? (
            <p className="textarea-successMessage" id={successId}>
              {successMessage}
            </p>
          ) : (
            <p className="textarea-guidMessage" id={guidanceId}>
              {guidMessage}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
});

Textarea.displayName = "Textarea";

export default Textarea;
