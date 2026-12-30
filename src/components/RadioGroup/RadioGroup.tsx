import React, { useEffect, useId, useState } from "react";
import "./style.css";
import FieldStatus from "../FieldStatus";
import useAsyncState from "../../hooks/useAsyncState";
import type { AsyncStateProps } from "../../types/async";

export type RadioOptionType = {
  label: React.ReactNode;
  value: string | number;
  id: string;
  disabled?: boolean;
};

export type RadioGroupPropsType = AsyncStateProps & {
  /** Group title; any ReactNode. */
  title?: React.ReactNode;
  options: RadioOptionType[];
  selectedOptionValue: string | number;
  flexDirection: "column" | "row";
  name: string;
  required?: boolean;
  disabled?: boolean;
  onChange: (value: string | number) => void;
  /** Base id for the group label and status message. */
  id?: string;
  /** Adds extra hint ids to `aria-describedby`. */
  "aria-describedby"?: string;
  /** Accessible name when no visible `title` is rendered. */
  "aria-label"?: string;
};

const RadioGroup: React.FC<RadioGroupPropsType> = ({
  title,
  options,
  selectedOptionValue,
  flexDirection,
  name,
  required,
  disabled = false,
  onChange,
  id,
  "aria-describedby": ariaDescribedBy,
  "aria-label": ariaLabel,
  loading,
  loadingText,
  errorMessage,
  emptyText,
  onRetry,
  retryText,
}) => {
  // Keep the previous uncontrolled-after-mount behaviour while also following
  // later changes to the controlled value.
  const [selectedOption, setSelectedOption] = useState(selectedOptionValue);
  useEffect(() => {
    setSelectedOption(selectedOptionValue);
  }, [selectedOptionValue]);

  const reactId = useId();
  const baseId = id ?? `radio-group-${reactId.replace(/:/g, "")}`;
  const titleId = `${baseId}-title`;
  const statusId = `${baseId}-status`;

  const asyncState = useAsyncState({
    loading,
    loadingText,
    errorMessage,
    emptyText,
    onRetry,
    retryText,
    isEmpty: options.length === 0,
    disabled,
  });

  const isContent = asyncState.status === "content";
  const showStatus = asyncState.status !== "content";
  const describedBy =
    [ariaDescribedBy, showStatus ? statusId : undefined].filter(Boolean).join(" ") || undefined;

  return (
    <div
      className={`radioGroup-container ${flexDirection}`}
      role="radiogroup"
      aria-labelledby={title ? titleId : undefined}
      aria-label={title ? undefined : ariaLabel}
      aria-required={required || undefined}
      aria-invalid={asyncState.hasError || undefined}
      aria-describedby={describedBy}
      aria-busy={asyncState.isLoading || undefined}
    >
      {title && required ? (
        <div className="radioGroup-header">
          <span className="radioGroup-required" aria-hidden="true">
            *
          </span>
          <h2 className="radioGroup-title" id={titleId}>
            {title}
          </h2>
        </div>
      ) : title ? (
        <div className="radioGroup-header">
          <h2 className="radioGroup-title" id={titleId}>
            {title}
          </h2>
        </div>
      ) : required ? (
        <div className="radioGroup-header">
          <span className="radioGroup-required" aria-hidden="true">
            *
          </span>
        </div>
      ) : null}

      {isContent ? (
        options.map((option) => {
          const isDisabled = disabled || option.disabled;
          return (
            <div className="radioGroup-body" key={option.value}>
              <input
                type="radio"
                className={`radioGroup-input ${isDisabled ? "disabled" : ""}`}
                name={name}
                id={option.id}
                disabled={isDisabled}
                checked={selectedOption === option.value}
                onChange={() => {
                  setSelectedOption(option.value);
                  onChange(option.value);
                }}
              />
              <span className={`radioGroup-circle ${isDisabled ? "disabled" : ""}`}></span>
              <label
                htmlFor={option.id}
                className={`radioGroup-label ${isDisabled ? "disabled" : ""}`}
              >
                {option.label}
              </label>
            </div>
          );
        })
      ) : (
        <FieldStatus
          id={statusId}
          kind={
            asyncState.status === "loading"
              ? "loading"
              : asyncState.status === "error"
                ? "error"
                : "empty"
          }
          message={asyncState.message}
          onRetry={asyncState.status === "error" ? onRetry : undefined}
          retryText={retryText}
        />
      )}
    </div>
  );
};

export default RadioGroup;
