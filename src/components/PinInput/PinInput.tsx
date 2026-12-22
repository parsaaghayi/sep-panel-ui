import React, { useEffect, useId, useRef, useState } from "react";
import "./style.css";
import ErrorIcon from "./../../images/error.svg";
import { resolveInputDirections, type InputDirection } from "../shared/inputEnhancements";
import { toLatinDigits } from "../TextField/TextField";

export type { InputDirection };

export type PinInputPropsType = {
  /** Number of boxes. Default 6. */
  length?: number;
  /** Controlled joined code value. */
  value?: string;
  /** Uncontrolled initial code. */
  defaultValue?: string;
  /** Called with the joined string on every change. */
  onChange?: (value: string) => void;
  /** Called once when the code becomes complete. */
  onComplete?: (value: string) => void;
  /** Render boxes as password inputs. */
  masked?: boolean;
  /** "numeric" (default, digits only) or "alphanumeric". */
  type?: "numeric" | "alphanumeric";
  disabled?: boolean;
  readOnly?: boolean;
  /** Error state (red ring + message), matching TextField styling. */
  error?: boolean;
  errorMessage?: string;
  /** Label content; any ReactNode. */
  label?: React.ReactNode;
  /** Persistent description below the field (guidance styling). */
  hint?: React.ReactNode;
  id?: string;
  name?: string;
  className?: string;
  autoFocus?: boolean;
  dir?: InputDirection;
  /** Direction of the boxes; first box is at the logical start. Defaults to `dir`. */
  valueDirection?: InputDirection;
  "aria-label"?: string;
  "aria-describedby"?: string;
};

const sanitize = (raw: string, type: "numeric" | "alphanumeric"): string => {
  const latin = toLatinDigits(raw);
  return type === "numeric" ? latin.replace(/[^0-9]/g, "") : latin.replace(/[^a-zA-Z0-9]/g, "");
};

const PinInput = React.forwardRef<HTMLDivElement, PinInputPropsType>(function PinInput(
  {
    length = 6,
    value,
    defaultValue = "",
    onChange,
    onComplete,
    masked = false,
    type = "numeric",
    disabled = false,
    readOnly = false,
    error = false,
    errorMessage,
    label,
    hint,
    id,
    name,
    className,
    autoFocus = false,
    dir,
    valueDirection,
    "aria-label": ariaLabel,
    "aria-describedby": ariaDescribedby,
  },
  forwardedRef,
) {
  const reactId = useId();
  const baseId = id ?? `pin-input-${reactId.replace(/:/g, "")}`;
  const errorId = `${baseId}-error`;
  const hintId = `${baseId}-hint`;

  const { valueDirection: resolvedDirection } = resolveInputDirections(
    dir,
    valueDirection,
    undefined,
  );
  const isRtl = resolvedDirection === "rtl";

  const toBoxes = (code: string): string[] => {
    const clean = sanitize(code, type).slice(0, length);
    return Array.from({ length }, (_, i) => clean[i] ?? "");
  };

  const isControlled = value !== undefined;
  const [internalBoxes, setInternalBoxes] = useState<string[]>(() => toBoxes(defaultValue));
  const boxes = isControlled ? toBoxes(value ?? "") : internalBoxes;
  const boxesRef = useRef(boxes);
  boxesRef.current = boxes;

  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);
  const wasCompleteRef = useRef(boxes.join("").length === length && sanitize(boxes.join(""), type).length === length);

  useEffect(() => {
    if (autoFocus) inputRefs.current[0]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const focusBox = (index: number) => {
    const target = Math.min(Math.max(index, 0), length - 1);
    inputRefs.current[target]?.focus();
    inputRefs.current[target]?.select();
  };

  const commit = (next: string[]) => {
    const joined = next.join("");
    if (!isControlled) setInternalBoxes(next);
    onChange?.(joined);
    const complete = joined.length === length;
    if (complete && !wasCompleteRef.current) onComplete?.(joined);
    wasCompleteRef.current = complete;
  };

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    index: number,
  ) => {
    if (disabled || readOnly) return;
    const raw = event.target.value;
    // Only the last typed character counts when a filled box is overwritten
    const typed = sanitize(raw, type);
    if (!typed) {
      if (raw !== "") return; // non-allowed character typed over a filled box: ignore
      const next = [...boxesRef.current];
      next[index] = "";
      commit(next);
      return;
    }
    const chars = typed.slice(-1);
    const next = [...boxesRef.current];
    next[index] = chars;
    commit(next);
    if (index < length - 1) focusBox(index + 1);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (disabled || readOnly) return;
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = [...boxesRef.current];
      if (next[index]) {
        next[index] = "";
        commit(next);
      } else if (index > 0) {
        next[index - 1] = "";
        commit(next);
        focusBox(index - 1);
      }
    } else if (event.key === "Delete") {
      event.preventDefault();
      const next = [...boxesRef.current];
      next[index] = "";
      commit(next);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      focusBox(isRtl ? index + 1 : index - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      focusBox(isRtl ? index - 1 : index + 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusBox(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusBox(length - 1);
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>, index: number) => {
    if (disabled || readOnly) return;
    event.preventDefault();
    const pasted = sanitize(event.clipboardData.getData("text/plain"), type);
    if (!pasted) return;
    const next = [...boxesRef.current];
    let cursor = index;
    for (const char of pasted) {
      if (cursor >= length) break;
      next[cursor] = char;
      cursor += 1;
    }
    commit(next);
    focusBox(Math.min(cursor, length - 1));
  };

  const hasError = error || Boolean(errorMessage);
  const describedBy =
    [ariaDescribedby, hint ? hintId : undefined, hasError && errorMessage ? errorId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const setContainerRef = (element: HTMLDivElement | null) => {
    if (typeof forwardedRef === "function") forwardedRef(element);
    else if (forwardedRef) forwardedRef.current = element;
  };

  return (
    <div
      ref={setContainerRef}
      className={`pinInput-container ${disabled ? "pinInput-disabled" : ""} ${hasError ? "pinInput-error" : ""} ${className ? className : ""}`}
      dir={resolvedDirection}
      data-value-direction={resolvedDirection}
    >
      {label ? (
        <label htmlFor={`${baseId}-0`} className="pinInput-label">
          {label}
        </label>
      ) : null}
      <div className="pinInput-boxes">
        {boxes.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
            id={`${baseId}-${index}`}
            name={name ? `${name}-${index}` : undefined}
            type={masked ? "password" : "text"}
            className="pinInput-box"
            value={digit}
            disabled={disabled}
            readOnly={readOnly}
            inputMode={type === "numeric" ? "numeric" : "text"}
            autoComplete={index === 0 ? "one-time-code" : "off"}
            maxLength={1}
            aria-label={ariaLabel ?? `Digit ${index + 1} of ${length}`}
            aria-describedby={describedBy}
            aria-invalid={hasError || undefined}
            onChange={(e) => handleChange(e, index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            onPaste={(e) => handlePaste(e, index)}
            onFocus={(e) => e.target.select()}
          />
        ))}
      </div>
      {hint ? (
        <p className="pinInput-hint" id={hintId}>
          {hint}
        </p>
      ) : null}
      {hasError && errorMessage ? (
        <div className="pinInput-message" role="alert" aria-live="assertive" aria-atomic="true">
          <img className="pinInput-errorIcon" src={ErrorIcon} alt="" aria-hidden="true" />
          <p className="pinInput-errorMessage" id={errorId}>
            {errorMessage}
          </p>
        </div>
      ) : null}
    </div>
  );
});

PinInput.displayName = "PinInput";

export default PinInput;
