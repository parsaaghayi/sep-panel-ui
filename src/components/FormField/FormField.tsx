import React, { useId } from "react";
import "./style.css";
import FieldStatus, { type FieldStatusKind } from "../FieldStatus";

export type FormFieldControlProps = {
  /** Generated (or consumer-provided) id for the control. */
  id: string;
  /** Mirrors the field's required state for the control. */
  required?: boolean;
  /** Space-separated ids of every rendered message plus any external hint. */
  "aria-describedby"?: string;
  /** `true` only while an error message is present. */
  "aria-invalid"?: boolean;
  /** Points at the error message id while invalid. */
  "aria-errormessage"?: string;
};

export type FormFieldPropsType = {
  /** Base id. When omitted a stable generated id is used. */
  id?: string;
  label?: React.ReactNode;
  required?: boolean;
  className?: string;
  /** Neutral helper text. */
  guidMessage?: React.ReactNode;
  /** Positive confirmation text. */
  successMessage?: React.ReactNode;
  /** Validation error; takes precedence over success and guidance. */
  errorMessage?: React.ReactNode;
  /** Render messages for assistive technology only. */
  srOnlyMessages?: boolean;
  /** Additional hint ids to keep in `aria-describedby`. */
  "aria-describedby"?: string;
  /** Render prop that receives the wiring to spread onto the real control. */
  children: (control: FormFieldControlProps) => React.ReactElement;
};

/**
 * Connects a label and validation messages to an arbitrary control.
 *
 * The control receives `id`, `aria-describedby`, `aria-invalid` and
 * `aria-errormessage`; any consumer-provided `aria-describedby` is merged
 * instead of being overwritten.
 */
const FormField: React.FC<FormFieldPropsType> = ({
  id,
  label,
  required,
  className,
  guidMessage,
  successMessage,
  errorMessage,
  srOnlyMessages = false,
  "aria-describedby": externalDescribedBy,
  children,
}) => {
  const reactId = useId();
  const baseId = id ?? `form-field-${reactId.replace(/:/g, "")}`;
  const guidanceId = `${baseId}-guidance`;
  const successId = `${baseId}-success`;
  const errorId = `${baseId}-error`;

  const hasError = errorMessage !== undefined && errorMessage !== null && errorMessage !== "";
  const hasSuccess = successMessage !== undefined && successMessage !== null && successMessage !== "";
  const hasGuidance = guidMessage !== undefined && guidMessage !== null && guidMessage !== "";

  let activeKind: FieldStatusKind | undefined;
  let activeMessage: React.ReactNode;
  let activeId: string | undefined;
  if (hasError) {
    activeKind = "error";
    activeMessage = errorMessage;
    activeId = errorId;
  } else if (hasSuccess) {
    activeKind = "success";
    activeMessage = successMessage;
    activeId = successId;
  } else if (hasGuidance) {
    activeKind = "guidance";
    activeMessage = guidMessage;
    activeId = guidanceId;
  }

  const describedBy =
    [externalDescribedBy, activeId].filter(Boolean).join(" ") || undefined;

  const control: FormFieldControlProps = {
    id: baseId,
    required,
    "aria-describedby": describedBy,
    "aria-invalid": hasError ? true : undefined,
    "aria-errormessage": hasError ? errorId : undefined,
  };

  return (
    <div className={`formField-container ${className ? className : ""}`.trim()}>
      {label ? (
        <label className="formField-label" htmlFor={baseId}>
          {label}
          {required ? <span className="formField-required"> *</span> : null}
        </label>
      ) : null}
      {children(control)}
      {activeKind && activeId ? (
        <FieldStatus
          id={activeId}
          kind={activeKind}
          message={activeMessage}
          srOnly={srOnlyMessages}
        />
      ) : null}
    </div>
  );
};

export default FormField;
