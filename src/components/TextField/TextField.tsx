import React, { ChangeEvent, useState, useEffect, useId, useRef } from "react";
import "./style.css";
import Info from "./../../images/info.svg";
import Success from "./../../images/success.svg";
import Error from "./../../images/error.svg";
import Spinner from "../Spinner";

/** Localisable strings rendered by TextField itself. */
export type TextFieldLabels = {
  /** Default text shown while `validating` is true. */
  validating: string;
};

/** Built-in Persian defaults; spread and translate to localise. */
export const defaultTextFieldLabels: TextFieldLabels = {
  validating: "در حال بررسی...",
};

// Validation Rule Type
export interface ValidationRule {
  rule: (value: string) => boolean;
  message: string;
}

// TextField Props Type
export type TextFieldPropsType = {
  // Basic Props
  type: "email" | "number" | "password" | "tel" | "text" | "url";
  direction?: "rtl" | "ltr";
  label?: string;
  className?: string;
  placeholder?: string;
  id: string;
  name?: string;
  value?: string | number;
  onChange: React.Dispatch<React.SetStateAction<string>>;

  // Icon Props
  firstIconSrc?: string;
  lastIconSrc?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  iconPosition?: "start" | "end";
  iconClick?: () => void;

  // Message Props
  guidMessage?: string;
  successMessage?: string;
  errorMessage?: string;
  /** Shows a polite "checking" state without blocking input. */
  validating?: boolean;
  /** Explicit validating text. Takes precedence over `labels.validating`. */
  validatingMessage?: string;
  /** Partial label overrides; omitted fields use `defaultTextFieldLabels`. */
  labels?: Partial<TextFieldLabels>;

  // State Props
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;

  // HTML Input Attributes
  maxLength?: number;
  minLength?: number;
  pattern?: string;
  autoComplete?: string;
  autoFocus?: boolean;
  tabIndex?: number;

  // Event Handlers
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyUp?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onKeyPress?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onPaste?: (e: React.ClipboardEvent<HTMLInputElement>) => void;

  // Validation Props
  validateOnChange?: boolean;
  validateOnBlur?: boolean;
  validationRules?: ValidationRule[];
  customValidator?: (value: string) => string | null;

  // Styling Props
  size?: "sm" | "md" | "lg";
  variant?: "outlined" | "filled" | "standard";
  color?: "primary" | "secondary" | "error" | "warning" | "success";
  fullWidth?: boolean;

  // Formatting Props
  formatter?: (value: string) => string;
  parser?: (value: string) => string;
  mask?: string;
  allowOnlyNumbers?: boolean;
  allowOnlyLetters?: boolean;

  // Accessibility Props
  "aria-label"?: string;
  "aria-describedby"?: string;
  role?: string;
};

const TextField = React.forwardRef<HTMLInputElement, TextFieldPropsType>(function TextField(
  {
    // Basic Props
    type,
    direction,
    label,
    className,
    placeholder,
    id,
    name,
    value,
    onChange,

    // Icon Props
    firstIconSrc,
    lastIconSrc,
    startIcon,
    endIcon,
    iconPosition = "end",
    iconClick,

    // Message Props
    guidMessage,
    successMessage,
    errorMessage,
    validating = false,
    validatingMessage,
    labels,

    // State Props
    disabled,
    readOnly,
    required,

    // HTML Input Attributes
    maxLength,
    minLength,
    pattern,
    autoComplete,
    autoFocus,
    tabIndex,

    // Event Handlers
    onKeyDown,
    onKeyUp,
    onKeyPress,
    onFocus,
    onBlur,
    onPaste,

    // Validation Props
    validateOnChange = true,
    validateOnBlur = true,
    validationRules,
    customValidator,

    // Styling Props
    size = "md",
    variant = "outlined",
    color = "primary",
    fullWidth = false,

    // Formatting Props
    formatter,
    parser,
    allowOnlyNumbers,
    allowOnlyLetters,

    // Accessibility Props
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedby,
    role,
  },
  forwardedRef,
) {
  const reactId = useId();
  const baseId = id ?? `text-field-${reactId.replace(/:/g, "")}`;
  const guidanceId = `${baseId}-guidance`;
  const successId = `${baseId}-success`;
  const errorId = `${baseId}-error`;
  const validatingId = `${baseId}-validating`;

  const [internalValue, setInternalValue] = useState<string>(value?.toString() || "");
  const [validationError, setValidationError] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Update internal value when external value changes
  useEffect(() => {
    setInternalValue(value?.toString() || "");
  }, [value]);

  // Validation function
  const validateInput = (inputValue: string): string => {
    if (customValidator) {
      const customError = customValidator(inputValue);
      if (customError) return customError;
    }

    if (validationRules) {
      for (const rule of validationRules) {
        if (!rule.rule(inputValue)) {
          return rule.message;
        }
      }
    }

    return "";
  };

  // Format input value
  const formatValue = (inputValue: string): string => {
    let formattedValue = inputValue;

    if (allowOnlyNumbers) {
      formattedValue = formattedValue.replace(/[^0-9]/g, "");
    }

    if (allowOnlyLetters) {
      formattedValue = formattedValue.replace(/[^a-zA-Z\u0600-\u06FF]/g, "");
    }

    if (formatter) {
      formattedValue = formatter(formattedValue);
    }

    return formattedValue;
  };

  // Parse input value
  const parseValue = (inputValue: string): string => {
    if (parser) {
      return parser(inputValue);
    }
    return inputValue;
  };

  // Handle input change
  const handleInputValue = (event: ChangeEvent<HTMLInputElement>) => {
    let inputValue = event.target.value;

    // Apply formatting
    inputValue = formatValue(inputValue);

    // Parse value
    const parsedValue = parseValue(inputValue);

    // Update internal state
    setInternalValue(inputValue);

    // Update parent component
    onChange(parsedValue);

    // Validate if needed
    if (validateOnChange) {
      const error = validateInput(parsedValue);
      setValidationError(error);
    }
  };

  // Handle focus
  const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(true);
    onFocus?.(event);
  };

  // Handle blur
  const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
    setIsFocused(false);

    // Validate on blur if needed
    if (validateOnBlur) {
      const error = validateInput(parseValue(internalValue));
      setValidationError(error);
    }

    onBlur?.(event);
  };

  // Handle key events
  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(event);
  };

  const handleKeyUp = (event: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyUp?.(event);
  };

  const handleKeyPress = (event: React.KeyboardEvent<HTMLInputElement>) => {
    onKeyPress?.(event);
  };

  // Handle paste
  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    onPaste?.(event);
  };

  // Handle icon click
  const handleIconClick = () => {
    if (iconClick) {
      iconClick();
    }
  };

  // Handle container click to focus input
  const handleContainerClick = () => {
    if (inputRef.current && !disabled && !readOnly) {
      inputRef.current.focus();
    }
  };

  // Get current error message
  const currentErrorMessage = errorMessage || validationError;

  // Get current success message
  const currentSuccessMessage = successMessage;

  // Get current guid message
  const currentGuidMessage = guidMessage;

  const isShowingError = Boolean(currentErrorMessage);
  const isShowingValidating = !isShowingError && !currentSuccessMessage && !currentGuidMessage && validating;

  const activeMessageKind = isShowingError
    ? "error"
    : currentSuccessMessage
      ? "success"
      : currentGuidMessage
        ? "guidance"
        : isShowingValidating
          ? "validating"
          : null;

  const activeMessageId =
    activeMessageKind === "error"
      ? errorId
      : activeMessageKind === "success"
        ? successId
        : activeMessageKind === "guidance"
          ? guidanceId
          : activeMessageKind === "validating"
            ? validatingId
            : undefined;

  const describedBy =
    [ariaDescribedby, activeMessageId].filter(Boolean).join(" ") || undefined;

  const setInputRef = (element: HTMLInputElement | null) => {
    inputRef.current = element;
    if (typeof forwardedRef === "function") {
      forwardedRef(element);
    } else if (forwardedRef) {
      forwardedRef.current = element;
    }
  };

  return (
    <div
      className={`textField-container ${fullWidth ? "textField-fullWidth" : ""} textField-${size} textField-${variant} textField-${color}`}
    >
      {label && (
        <label htmlFor={baseId} className="textField-label">
          {label}
          {required && <span className="textField-required"> *</span>}
        </label>
      )}
      <div
        className={`textField-input ${isShowingError ? "errorMessage" : ""} ${disabled ? "disabled" : ""} ${isFocused ? "focused" : ""} ${readOnly ? "readOnly" : ""}`}
        onClick={handleContainerClick}
      >
        {/* Start Icon */}
        {(firstIconSrc || (startIcon && iconPosition === "start")) && (
          <div
            className="textField-icon textField-startIcon"
            onClick={iconClick ? handleIconClick : undefined}
            style={{ cursor: iconClick ? "pointer" : "default" }}
          >
            {firstIconSrc ? (
              <img src={firstIconSrc} alt="" aria-hidden="true" />
            ) : (
              startIcon
            )}
          </div>
        )}

        <input
          ref={setInputRef}
          type={type}
          className={`textField-inputElement ${className ? className : ""}`}
          id={baseId}
          name={name}
          placeholder={placeholder ? placeholder : ""}
          style={{ direction: direction }}
          disabled={disabled}
          readOnly={readOnly}
          required={required}
          value={internalValue}
          maxLength={maxLength}
          minLength={minLength}
          pattern={pattern}
          autoComplete={autoComplete}
          autoFocus={autoFocus}
          tabIndex={tabIndex}
          aria-label={ariaLabel}
          aria-describedby={describedBy}
          aria-invalid={isShowingError || undefined}
          aria-errormessage={isShowingError ? errorId : undefined}
          aria-busy={isShowingValidating || undefined}
          role={role}
          onChange={handleInputValue}
          onFocus={handleFocus}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          onKeyPress={handleKeyPress}
          onPaste={handlePaste}
        />

        {/* End Icon */}
        {(lastIconSrc || (endIcon && iconPosition === "end")) && (
          <div
            className="textField-icon textField-endIcon"
            onClick={iconClick ? handleIconClick : undefined}
            style={{ cursor: iconClick ? "pointer" : "default" }}
          >
            {lastIconSrc ? <img src={lastIconSrc} alt="" aria-hidden="true" /> : endIcon}
          </div>
        )}
      </div>

      {/* Messages */}
      {activeMessageKind ? (
        <div
          className="textField-message"
          role={isShowingError ? "alert" : isShowingValidating ? "status" : undefined}
          aria-live={isShowingError ? "assertive" : isShowingValidating ? "polite" : undefined}
          aria-atomic={isShowingError || isShowingValidating ? "true" : undefined}
        >
          {activeMessageKind === "error" ? (
            <img className="textField-errorIcon" src={Error} alt="" aria-hidden="true" />
          ) : activeMessageKind === "success" ? (
            <img className="textField-successIcon" src={Success} alt="" aria-hidden="true" />
          ) : activeMessageKind === "guidance" ? (
            <img className="textField-guidIcon" src={Info} alt="" aria-hidden="true" />
          ) : (
            <Spinner size="sm" className="textField-loadingIcon" />
          )}

          {activeMessageKind === "error" ? (
            <p className="textField-errorMessage" id={errorId}>
              {currentErrorMessage}
            </p>
          ) : activeMessageKind === "success" ? (
            <p className="textField-successMessage" id={successId}>
              {currentSuccessMessage}
            </p>
          ) : activeMessageKind === "guidance" ? (
            <p className="textField-guidMessage" id={guidanceId}>
              {currentGuidMessage}
            </p>
          ) : (
            <p className="textField-guidMessage" id={validatingId}>
              {validatingMessage ?? labels?.validating ?? defaultTextFieldLabels.validating}
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
});

TextField.displayName = "TextField";

export default TextField;
