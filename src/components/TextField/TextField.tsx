import React, { ChangeEvent, useState, useEffect, useId, useRef } from "react";
import "./style.css";
import Info from "./../../images/info.svg";
import Success from "./../../images/success.svg";
import Error from "./../../images/error.svg";
import Spinner from "../Spinner";
import {
  CharacterCounter,
  hasAdornment,
  resolveInputDirections,
  shouldShowCharacterCounter,
  type InputDirection,
} from "../shared/inputEnhancements";

export type { InputDirection };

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
  /** Default direction for both value and placeholder. Either can be overridden below. */
  direction?: "rtl" | "ltr";
  /** Direction of the entered value (input `dir` + alignment start). Falls back to `direction`. */
  valueDirection?: InputDirection;
  /** Direction of the placeholder, independent of the value. Falls back to `direction`. */
  placeholderDirection?: InputDirection;
  /** Label content; any ReactNode (icons, hints, custom required markers). */
  label?: React.ReactNode;
  /** Persistent description shown below the field with guidance styling;
   *  wired into `aria-describedby`. Independent of `guidMessage`. */
  hint?: React.ReactNode;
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

  // Adornment Props (independent of the icon props above; both may coexist)
  /** Static decoration rendered inside the box at the logical start, before the input. */
  prefix?: React.ReactNode;
  /** Static decoration rendered inside the box at the logical end, after the input.
   *  Wins over the automatic character counter. */
  suffix?: React.ReactNode;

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
  /** Opt out of the automatic "{current}/{maxLength}" counter shown when
   *  `maxLength` is set (default: true). An explicit `suffix` also wins over it. */
  showCharacterCounter?: boolean;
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
  /** Alias for `formatter` when a function; `"thousands"` enables built-in grouping. */
  format?: "thousands" | ((value: string) => string);
  /** Built-in thousands grouping: displayed value is grouped, `onChange` yields
   *  the raw ungrouped digit string. Separator follows direction (`","` LTR,
   *  `"٬"` RTL) unless `groupSeparator` overrides it. */
  numericFormat?: "thousands" | boolean;
  groupSeparator?: string;
  parser?: (value: string) => string;
  mask?: string;
  allowOnlyNumbers?: boolean;
  allowOnlyLetters?: boolean;

  // Accessibility Props
  "aria-label"?: string;
  "aria-describedby"?: string;
  role?: string;
};

/** Converts Persian/Arabic-Indic digits to Latin digits. */
export function toLatinDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

/** Digits only (Latin), from a possibly grouped/localised string. */
export function digitsOnly(value: string): string {
  return toLatinDigits(value).replace(/[^0-9]/g, "");
}

/** Groups a raw digit string in thousands, e.g. "1234567" -> "1,234,567". */
export function formatThousands(rawDigits: string, separator = ","): string {
  return digitsOnly(rawDigits).replace(/\B(?=(\d{3})+(?!\d))/g, separator);
}

const TextField = React.forwardRef<HTMLInputElement, TextFieldPropsType>(function TextField(
  {
    // Basic Props
    type,
    direction,
    valueDirection,
    placeholderDirection,
    label,
    hint,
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
    prefix,
    suffix,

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
    showCharacterCounter,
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
    format,
    numericFormat,
    groupSeparator,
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
  const hintId = `${baseId}-hint`;
  const guidanceId = `${baseId}-guidance`;
  const successId = `${baseId}-success`;
  const errorId = `${baseId}-error`;
  const validatingId = `${baseId}-validating`;

  const numericEnabled =
    numericFormat === true || numericFormat === "thousands" || format === "thousands";
  const formatterFn =
    typeof formatter === "function"
      ? formatter
      : typeof format === "function"
        ? (format as (value: string) => string)
        : undefined;
  const { valueDirection: resolvedValueDirectionEarly } = resolveInputDirections(
    direction,
    valueDirection,
    placeholderDirection,
  );
  const thousandsSeparator =
    groupSeparator ?? (resolvedValueDirectionEarly === "rtl" ? "٬" : ",");
  const displayOfExternal = (raw: string): string =>
    numericEnabled ? formatThousands(raw, thousandsSeparator) : raw;

  const [internalValue, setInternalValue] = useState<string>(() =>
    displayOfExternal(value?.toString() || ""),
  );
  const [validationError, setValidationError] = useState<string>("");
  const [isFocused, setIsFocused] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const pendingCaretRef = useRef<number | null>(null);

  // Update internal value when external value changes
  useEffect(() => {
    setInternalValue(displayOfExternal(value?.toString() || ""));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, numericEnabled, thousandsSeparator]);

  // Restore a preserved caret after regrouping (numeric formatting)
  useEffect(() => {
    if (pendingCaretRef.current !== null && inputRef.current) {
      try {
        inputRef.current.setSelectionRange(pendingCaretRef.current, pendingCaretRef.current);
      } catch {
        /* selection not supported (e.g. some input types) */
      }
      pendingCaretRef.current = null;
    }
  }, [internalValue]);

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

    if (numericEnabled) {
      // Thousands grouping implies digits only (Persian/Arabic digits normalised)
      formattedValue = formatThousands(formattedValue, thousandsSeparator);
    } else if (allowOnlyNumbers) {
      formattedValue = formattedValue.replace(/[^0-9]/g, "");
    }

    if (allowOnlyLetters) {
      formattedValue = formattedValue.replace(/[^a-zA-Z\u0600-\u06FF]/g, "");
    }

    if (formatterFn) {
      formattedValue = formatterFn(formattedValue);
    }

    return formattedValue;
  };

  // Parse input value: with numeric formatting, consumers get the raw digit string
  const parseValue = (inputValue: string): string => {
    if (numericEnabled) {
      const raw = digitsOnly(inputValue);
      return parser ? parser(raw) : raw;
    }
    if (parser) {
      return parser(inputValue);
    }
    return inputValue;
  };

  // Caret position in `formatted` that keeps the same number of digits before it
  const caretAfterDigits = (formatted: string, digitCount: number): number => {
    if (digitCount <= 0) return 0;
    let seen = 0;
    for (let i = 0; i < formatted.length; i += 1) {
      if (/[0-9]/.test(formatted[i])) {
        seen += 1;
        if (seen >= digitCount) return i + 1;
      }
    }
    return formatted.length;
  };

  // Handle input change
  const handleInputValue = (event: ChangeEvent<HTMLInputElement>) => {
    const rawInput = event.target.value;
    let inputValue = formatValue(rawInput);

    if (numericEnabled) {
      const caret = event.target.selectionStart ?? rawInput.length;
      const digitsBeforeCaret = digitsOnly(rawInput.slice(0, caret)).length;
      pendingCaretRef.current = caretAfterDigits(inputValue, digitsBeforeCaret);
    }

    // Parse value (raw, unformatted — separators are display-only)
    let parsedValue = parseValue(inputValue);

    // With numeric formatting, maxLength limits the raw digit count, not the
    // displayed string (which includes grouping separators).
    if (numericEnabled && maxLength !== undefined && parsedValue.length > maxLength) {
      const rawTruncated = digitsOnly(inputValue).slice(0, maxLength);
      inputValue = formatValue(rawTruncated);
      parsedValue = parser ? parser(rawTruncated) : rawTruncated;
      const digitsBeforeCaret = Math.min(
        digitsOnly(rawInput.slice(0, event.target.selectionStart ?? rawInput.length)).length,
        maxLength,
      );
      pendingCaretRef.current = caretAfterDigits(inputValue, digitsBeforeCaret);
    }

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
  const isShowingValidating =
    !isShowingError && !currentSuccessMessage && !currentGuidMessage && validating;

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
    [ariaDescribedby, hint ? hintId : undefined, activeMessageId].filter(Boolean).join(" ") ||
    undefined;

  const {
    valueDirection: resolvedValueDirection,
    placeholderDirection: resolvedPlaceholderDirection,
  } = resolveInputDirections(direction, valueDirection, placeholderDirection);
  const showCounter = shouldShowCharacterCounter(maxLength, showCharacterCounter, suffix);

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
      className={`textField-container ${fullWidth ? "textField-fullWidth" : ""} textField-${size} textField-${variant} textField-${color} ${
        resolvedPlaceholderDirection
          ? `textField-placeholder-${resolvedPlaceholderDirection} textField-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
          : ""
      } ${resolvedValueDirection ? `textField-value-${resolvedValueDirection}` : ""}`}
      data-value-direction={resolvedValueDirection}
      data-placeholder-direction={resolvedPlaceholderDirection}
    >
      {label && (
        <label htmlFor={baseId} className="textField-label">
          {label}
          {required && <span className="textField-required"> *</span>}
        </label>
      )}
      <div
        className={`textField-input ${isShowingError ? "errorMessage" : ""} ${disabled ? "disabled" : ""} ${isFocused ? "focused" : ""} ${readOnly ? "readOnly" : ""} ${
          resolvedPlaceholderDirection
            ? `textField-placeholder-${resolvedPlaceholderDirection} textField-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
            : ""
        }`}
        data-value-direction={resolvedValueDirection}
        data-placeholder-direction={resolvedPlaceholderDirection}
        dir={resolvedValueDirection}
        onClick={handleContainerClick}
      >
        {/* Start Icon */}
        {(firstIconSrc || (startIcon && iconPosition === "start")) && (
          <div
            className="textField-icon textField-startIcon"
            onClick={iconClick ? handleIconClick : undefined}
            style={{ cursor: iconClick ? "pointer" : "default" }}
          >
            {firstIconSrc ? <img src={firstIconSrc} alt="" aria-hidden="true" /> : startIcon}
          </div>
        )}

        {hasAdornment(prefix) && (
          <span aria-hidden="true" className="textField-prefix sep-input-prefix">
            {prefix}
          </span>
        )}

        <input
          ref={setInputRef}
          type={type}
          className={`textField-inputElement ${className ? className : ""}`}
          id={baseId}
          name={name}
          placeholder={placeholder ? placeholder : ""}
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
          maxLength={numericEnabled ? undefined : maxLength}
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

        {hasAdornment(suffix) ? (
          <span aria-hidden="true" className="textField-suffix sep-input-suffix">
            {suffix}
          </span>
        ) : showCounter && maxLength !== undefined ? (
          <CharacterCounter
            currentLength={parseValue(internalValue).length}
            maxLength={maxLength}
            className="textField-characterCounter textField-charCounter"
          />
        ) : null}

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

      {/* Persistent hint (below the field, guidance styling) */}
      {hint ? (
        <p className="textField-hint" id={hintId}>
          {hint}
        </p>
      ) : null}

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
