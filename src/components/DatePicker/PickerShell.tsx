import * as React from "react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PickerShellProps, DropdownPositionType, resolveDatePickerLabels } from "./types";
import { useFloatingPosition, type ResolvedFloatingPlacement } from "../../hooks/useFloatingPosition";

function resolvedPositionExternal(
  dropdownPosition: DropdownPositionType | undefined,
): ResolvedFloatingPlacement {
  return dropdownPosition && dropdownPosition !== "auto" ? dropdownPosition : "bottom";
}
import FieldStatus from "../FieldStatus";
import infoIcon from "../../images/info.svg";
import successIcon from "../../images/success.svg";
import errorIcon from "../../images/error.svg";
import "./style.css";
import {
  CharacterCounter,
  hasAdornment,
  resolveInputDirections,
  shouldShowCharacterCounter,
} from "../shared/inputEnhancements";

const PickerShell: React.FC<PickerShellProps> = ({
  id,
  label,
  className,
  placeholder,
  firstIconSrc,
  lastIconSrc,
  startIcon,
  endIcon,
  iconPosition = "end",
  iconClick,
  prefix,
  suffix,
  valueDirection,
  placeholderDirection,
  maxLength,
  showCharacterCounter,
  guidMessage,
  successMessage,
  errorMessage,
  hint,
  manualEntry,
  invalidDateMessage,
  clearable,
  autoComplete,
  onManualValueChange,
  formatManualText,
  loading = false,
  loadingText,
  disabled = false,
  readOnly = false,
  required = false,
  size = "md",
  variant = "outlined",
  color = "primary",
  fullWidth = false,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedby,
  role,
  open,
  onOpenChange,
  displayValue,
  locale,
  direction,
  dropdownPosition,
  portal = false,
  labels,
  children,
}) => {
  const resolvedLabels = resolveDatePickerLabels(locale, labels);
  const reactId = useId();
  const baseId = id ?? `date-picker-${reactId.replace(/:/g, "")}`;
  const errorId = `${baseId}-error`;
  const successId = `${baseId}-success`;
  const guidanceId = `${baseId}-guidance`;
  const loadingId = `${baseId}-loading`;
  const hintId = `${baseId}-hint`;

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const calendarWrapRef = useRef<HTMLDivElement>(null);
  const [isFocused, setIsFocused] = useState(false);

  const closeCalendar = React.useCallback(() => {
    onOpenChange(false);
  }, [onOpenChange]);
  const floating = useFloatingPosition({
    open: portal && open,
    anchorRef: inputRef,
    floatingRef: calendarWrapRef,
    placement: dropdownPosition,
    onAnchorOutOfView: closeCalendar,
  });
  const effectivePosition: ResolvedFloatingPlacement = portal
    ? floating.placement
    : resolvedPositionExternal(dropdownPosition);
  const [resolvedPosition, setResolvedPosition] = useState<Exclude<DropdownPositionType, "auto">>(
    dropdownPosition && dropdownPosition !== "auto" ? dropdownPosition : "bottom",
  );

  const resolvePosition = React.useCallback(() => {
    const requested = dropdownPosition ?? "bottom";
    if (requested !== "auto") {
      setResolvedPosition(requested);
      return;
    }
    if (inputRef.current && typeof window !== "undefined") {
      const rect = inputRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setResolvedPosition(spaceBelow >= spaceAbove ? "bottom" : "top");
    }
  }, [dropdownPosition]);

  useEffect(() => {
    if (open) resolvePosition();
  }, [open, resolvePosition]);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideContainer = containerRef.current?.contains(target);
      const insideInput = inputRef.current?.contains(target);
      const insideCalendar = calendarWrapRef.current?.contains(target);
      if (!insideContainer && !insideInput && !insideCalendar) {
        onOpenChange(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        onOpenChange(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onOpenChange]);

  const {
    valueDirection: resolvedValueDirection,
    placeholderDirection: resolvedPlaceholderDirection,
  } = resolveInputDirections(direction, valueDirection, placeholderDirection);
  const showCounter = shouldShowCharacterCounter(maxLength, showCharacterCounter, suffix);

  const canToggle = !disabled && !readOnly && !loading;
  const manualEnabled =
    manualEntry !== false && !readOnly && !disabled && !loading && onManualValueChange !== undefined;

  const [localText, setLocalTextState] = useState(displayValue);
  const localTextRef = useRef(localText);
  const setLocalText = (text: string) => {
    localTextRef.current = text;
    setLocalTextState(text);
  };
  const prevDisplayRef = useRef(displayValue);
  useEffect(() => {
    const prev = prevDisplayRef.current;
    prevDisplayRef.current = displayValue;
    if (displayValue === prev) return;
    // Sync picker/external changes unless the user is mid-edit on diverged text
    if (localTextRef.current === prev) setLocalText(displayValue);
  }, [displayValue]);

  // Caret restoration after display-only separator insertion during typing
  const pendingCaretRef = useRef<number | null>(null);
  useEffect(() => {
    if (pendingCaretRef.current !== null && inputRef.current) {
      try {
        inputRef.current.setSelectionRange(pendingCaretRef.current, pendingCaretRef.current);
      } catch {
        /* selection not supported */
      }
      pendingCaretRef.current = null;
    }
  }, [localText]);

  const isDigitChar = (ch: string): boolean => /[0-9\u06F0-\u06F9\u0660-\u0669]/.test(ch);
  const caretAfterDigits = (formatted: string, digitCount: number): number => {
    if (digitCount <= 0) return 0;
    let seen = 0;
    for (let i = 0; i < formatted.length; i += 1) {
      if (isDigitChar(formatted[i])) {
        seen += 1;
        if (seen >= digitCount) {
          // Land after an auto-inserted separator at a segment boundary
          let pos = i + 1;
          while (pos < formatted.length && !isDigitChar(formatted[pos])) pos += 1;
          return pos;
        }
      }
    }
    return formatted.length;
  };

  const [internalError, setInternalError] = useState<string | null>(null);
  const effectiveErrorMessage = errorMessage || internalError || undefined;
  const effectiveDisplayText = manualEnabled ? localText : displayValue;
  const showClearButton =
    clearable !== false &&
    !disabled &&
    !readOnly &&
    !loading &&
    onManualValueChange !== undefined &&
    effectiveDisplayText.length > 0;

  const commitManualText = (text: string, phase: "change" | "commit"): boolean => {
    if (!onManualValueChange) return true;
    const valid = onManualValueChange(text, phase);
    if (!valid) {
      setInternalError(
        invalidDateMessage ?? resolvedLabels.invalidDate ?? "Invalid date",
      );
    } else if (phase === "commit" || phase === "change") {
      setInternalError(null);
    }
    return valid;
  };

  const hasError = Boolean(effectiveErrorMessage);
  const activeMessageId = loading
    ? loadingId
    : hasError
      ? errorId
      : successMessage
        ? successId
        : guidMessage
          ? guidanceId
          : undefined;
  const describedBy =
    [ariaDescribedby, hint ? hintId : undefined, activeMessageId].filter(Boolean).join(" ") ||
    undefined;

  const handleContainerClick = () => {
    if (!canToggle) return;
    if (!portal) onOpenChange(!open);
    else if (!open) onOpenChange(true);
  };

  const handleIconClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (iconClick) {
      iconClick();
    } else if (canToggle) {
      if (!portal) onOpenChange(!open);
      else if (!open) onOpenChange(true);
    }
  };

  const body = (
    <div
      ref={containerRef}
      className={`datePicker-container datePicker-dropdown-${portal ? effectivePosition : resolvedPosition} ${
        fullWidth ? "datePicker-fullWidth" : ""
      } datePicker-${size} datePicker-${variant} datePicker-${color} ${
        resolvedPlaceholderDirection
          ? `datePicker-placeholder-${resolvedPlaceholderDirection} datePicker-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
          : ""
      } ${resolvedValueDirection ? `datePicker-value-${resolvedValueDirection}` : ""}`}
      data-value-direction={resolvedValueDirection}
      data-placeholder-direction={resolvedPlaceholderDirection}
      style={{ direction }}
    >
      {label && (
        <label htmlFor={baseId} className="datePicker-label">
          {label}
          {required && <span className="datePicker-required"> *</span>}
        </label>
      )}

      <div
        className={`datePicker-input ${hasError ? "errorMessage" : ""} ${disabled ? "disabled" : ""} ${isFocused ? "focused" : ""} ${readOnly ? "readOnly" : ""} ${
          resolvedPlaceholderDirection
            ? `datePicker-placeholder-${resolvedPlaceholderDirection} datePicker-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
            : ""
        }`}
        data-value-direction={resolvedValueDirection}
        data-placeholder-direction={resolvedPlaceholderDirection}
        dir={resolvedValueDirection}
      >
        {(firstIconSrc || (startIcon && iconPosition === "start")) && (
          <div
            className="datePicker-icon datePicker-startIcon"
            onClick={handleIconClick}
            style={{ cursor: iconClick || canToggle ? "pointer" : "default" }}
          >
            {firstIconSrc ? <img src={firstIconSrc} alt="" aria-hidden="true" /> : startIcon}
          </div>
        )}

        {hasAdornment(prefix) && (
          <span aria-hidden="true" className="datePicker-prefix sep-input-prefix">
            {prefix}
          </span>
        )}

        <input
          ref={inputRef}
          type="text"
          className={`datePicker-inputElement ${className ? className : ""}`}
          id={baseId}
          placeholder={placeholder || ""}
          dir={resolvedValueDirection}
          data-value-direction={resolvedValueDirection}
          data-placeholder-direction={resolvedPlaceholderDirection}
          style={{
            direction: resolvedValueDirection,
            ...(resolvedValueDirection ? { textAlign: "start" as const } : {}),
          }}
          maxLength={maxLength}
          autoComplete={autoComplete ?? "off"}
          value={effectiveDisplayText}
          readOnly={!manualEnabled}
          disabled={disabled}
          required={required}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={hasError || undefined}
          aria-errormessage={hasError ? errorId : undefined}
          aria-busy={loading || undefined}
          role={role}
          onFocus={() => setIsFocused(true)}
          onBlur={() => {
            setIsFocused(false);
            if (manualEnabled) {
              const valid = commitManualText(localTextRef.current, "commit");
              if (!valid) setLocalText(displayValue);
            }
          }}
          onChange={(event) => {
            const raw = event.target.value;
            let text = raw;
            if (formatManualText) {
              const formatted = formatManualText(raw);
              const prev = localTextRef.current;
              if (raw.length < prev.length && formatted.length >= prev.length && formatted !== raw) {
                // Backspace swallowed an auto-inserted separator and formatting
                // put it back: delete the digit before it instead.
                const digitChars = [...raw].filter(isDigitChar);
                digitChars.pop();
                text = formatManualText(digitChars.join(""));
              } else {
                text = formatted;
              }
              const selection = event.target.selectionStart;
              if (selection !== null) {
                let digitsBefore = [...raw.slice(0, selection)].filter(isDigitChar).length;
                if (text !== formatted) digitsBefore = Math.max(0, digitsBefore - 1);
                pendingCaretRef.current = caretAfterDigits(text, digitsBefore);
              }
            }
            setLocalText(text);
            if (manualEnabled) commitManualText(text, "change");
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter" && manualEnabled) {
              event.preventDefault();
              commitManualText(localTextRef.current, "commit");
            }
          }}
          onClick={handleContainerClick}
        />

        {hasAdornment(suffix) ? (
          <span aria-hidden="true" className="datePicker-suffix sep-input-suffix">
            {suffix}
          </span>
        ) : showCounter && maxLength !== undefined ? (
          <CharacterCounter
            currentLength={effectiveDisplayText.length}
            maxLength={maxLength}
            className="datePicker-characterCounter datePicker-charCounter"
          />
        ) : null}

        {showClearButton && (
          <button
            type="button"
            className="datePicker-clearButton"
            aria-label={resolvedLabels.clear}
            onClick={(event) => {
              event.stopPropagation();
              setLocalText("");
              setInternalError(null);
              onManualValueChange?.("", "commit");
              inputRef.current?.focus();
            }}
          >
            <span aria-hidden="true">×</span>
          </button>
        )}

        {(lastIconSrc || (endIcon && iconPosition === "end")) && (
          <div
            className="datePicker-icon datePicker-endIcon"
            onClick={handleIconClick}
            style={{ cursor: iconClick || canToggle ? "pointer" : "default" }}
          >
            {lastIconSrc ? <img src={lastIconSrc} alt="" aria-hidden="true" /> : endIcon}
          </div>
        )}
      </div>

      {hint ? (
        <p className="datePicker-hint" id={hintId}>
          {hint}
        </p>
      ) : null}

      {open && !loading && !portal ? children : null}

      {loading ? (
        <FieldStatus
          id={loadingId}
          kind="loading"
          message={loadingText ?? resolvedLabels.loading}
          className="datePicker-status"
        />
      ) : guidMessage || successMessage || effectiveErrorMessage ? (
        <div
          className="datePicker-message"
          role={hasError ? "alert" : undefined}
          aria-live={hasError ? "assertive" : undefined}
          aria-atomic={hasError ? "true" : undefined}
        >
          {hasError ? (
            <img className="datePicker-errorIcon" src={errorIcon} alt="" aria-hidden="true" />
          ) : successMessage ? (
            <img className="datePicker-successIcon" src={successIcon} alt="" aria-hidden="true" />
          ) : (
            <img className="datePicker-guidIcon" src={infoIcon} alt="" aria-hidden="true" />
          )}

          {hasError ? (
            <p className="datePicker-errorMessage" id={errorId}>
              {effectiveErrorMessage}
            </p>
          ) : successMessage ? (
            <p className="datePicker-successMessage" id={successId}>
              {successMessage}
            </p>
          ) : (
            <p className="datePicker-guidMessage" id={guidanceId}>
              {guidMessage}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );

  if (portal && open && !loading && typeof document !== "undefined") {
    return (
      <>
        {body}
        {createPortal(
          <div
            ref={calendarWrapRef}
            data-portal="true"
            className={`datePicker-portalWrap datePicker-dropdown-${effectivePosition}`}
            style={floating.style}
          >
            {children}
          </div>,
          document.body,
        )}
      </>
    );
  }
  return body;
};

export default PickerShell;
