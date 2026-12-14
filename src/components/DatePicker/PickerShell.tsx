import * as React from "react";
import { useEffect, useId, useRef, useState } from "react";
import { PickerShellProps, DropdownPositionType, resolveDatePickerLabels } from "./types";
import FieldStatus from "../FieldStatus";
import infoIcon from "../../images/info.svg";
import successIcon from "../../images/success.svg";
import errorIcon from "../../images/error.svg";
import "./style.css";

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
  guidMessage,
  successMessage,
  errorMessage,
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

  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [resolvedPosition, setResolvedPosition] = useState<
    Exclude<DropdownPositionType, "auto">
  >(dropdownPosition && dropdownPosition !== "auto" ? dropdownPosition : "bottom");

  function resolvePosition() {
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
  }

  useEffect(() => {
    if (open) resolvePosition();
  }, [open]);

  useEffect(() => {
    if (!open || typeof document === "undefined") return;

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        onOpenChange(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onOpenChange(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onOpenChange]);

  const canToggle = !disabled && !readOnly && !loading;
  const hasError = Boolean(errorMessage);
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
    [ariaDescribedby, activeMessageId].filter(Boolean).join(" ") || undefined;

  const handleContainerClick = () => {
    if (!canToggle) return;
    onOpenChange(!open);
  };

  const handleIconClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    if (iconClick) {
      iconClick();
    } else if (canToggle) {
      onOpenChange(!open);
    }
  };

  return (
    <div
      ref={containerRef}
      className={`datePicker-container datePicker-dropdown-${resolvedPosition} ${
        fullWidth ? "datePicker-fullWidth" : ""
      } datePicker-${size} datePicker-${variant} datePicker-${color}`}
      style={{ direction }}
    >
      {label && (
        <label htmlFor={baseId} className="datePicker-label">
          {label}
          {required && <span className="datePicker-required"> *</span>}
        </label>
      )}

      <div
        className={`datePicker-input ${hasError ? "errorMessage" : ""} ${disabled ? "disabled" : ""} ${isFocused ? "focused" : ""} ${readOnly ? "readOnly" : ""}`}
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

        <input
          ref={inputRef}
          type="text"
          className={`datePicker-inputElement ${className ? className : ""}`}
          id={baseId}
          placeholder={placeholder || ""}
          value={displayValue}
          readOnly
          disabled={disabled}
          required={required}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={hasError || undefined}
          aria-errormessage={hasError ? errorId : undefined}
          aria-busy={loading || undefined}
          role={role}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          onClick={handleContainerClick}
        />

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

      {open && !loading && children}

      {loading ? (
        <FieldStatus
          id={loadingId}
          kind="loading"
          message={loadingText ?? resolvedLabels.loading}
          className="datePicker-status"
        />
      ) : guidMessage || successMessage || errorMessage ? (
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
              {errorMessage}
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
};

export default PickerShell;
