import React, { useEffect, useId } from "react";
import { createPortal } from "react-dom";
import "./style.css";
import warning from "./../../images/warning.svg";
import error from "./../../images/error.svg";
import Button from "../Button";
import useFocusTrap from "../../hooks/useFocusTrap";

export type ModalPropsType = {
  title: string;
  type?: "base" | "warning" | "danger";
  className?: string;
  showModal: boolean;
  setShowModal: React.Dispatch<React.SetStateAction<boolean>>;
  children: React.ReactElement;
  onClickOutClose?: boolean;
  submitButtonLabel?: string;
  cancelButtonLabel?: string;
  /** Called whenever the modal requests to close itself (backdrop, Esc, cancel). */
  onClose?: () => void;
  /** Close on Escape. Defaults to `true`. */
  closeOnEscape?: boolean;
  /** Render the dialog at the end of `<body>`. Defaults to `false` for compatibility. */
  portal?: boolean;
  /** Prevent closing through the backdrop/cancel/Esc without a decision. */
  disableClose?: boolean;
  /** Base id for the dialog; title/description ids are derived from it. */
  id?: string;
  /** Accessible name when you do not want the visible title to be used. */
  "aria-label"?: string;
  /** Id(s) of description content, announced after the title. */
  "aria-describedby"?: string;
  /** Shows a loading state on the submit button. */
  submitLoading?: boolean;
  submitDisabled?: boolean;
  cancelDisabled?: boolean;
} & (
  | { submitButtonLabel: string; onSubmit: () => void }
  | { submitButtonLabel?: never; onSubmit?: () => void }
);

const Modal: React.FC<ModalPropsType> = ({
  title,
  type,
  className,
  showModal,
  setShowModal,
  children,
  submitButtonLabel,
  cancelButtonLabel,
  onClickOutClose = cancelButtonLabel === undefined || cancelButtonLabel === "" ? true : false,
  onSubmit,
  onClose,
  closeOnEscape = true,
  portal = false,
  disableClose = false,
  id,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  submitLoading = false,
  submitDisabled = false,
  cancelDisabled = false,
}) => {
  const reactId = useId();
  const baseId = id ?? `modal-${reactId.replace(/:/g, "")}`;
  const titleId = `${baseId}-title`;
  const descriptionId = `${baseId}-description`;
  const hasDescription = ariaDescribedBy !== undefined;

  const requestClose = () => {
    if (disableClose) return;
    setShowModal(false);
    onClose?.();
  };

  const dialogRef = useFocusTrap<HTMLDivElement>(showModal, {
    onEscape: closeOnEscape && !disableClose ? requestClose : undefined,
  });

  // Lock background scrolling while the dialog is open.
  useEffect(() => {
    if (!showModal || typeof document === "undefined") return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [showModal]);

  if (!showModal) return null;

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!onClickOutClose) return;
    if (event.target === event.currentTarget) {
      requestClose();
    }
  };

  const hasFooter = Boolean(submitButtonLabel || cancelButtonLabel);

  const dialog = (
    <div
      className={`modal-container ${showModal ? "show" : ""} ${className ? className : ""}`.trim()}
      onClick={handleBackdropClick}
      data-testid="modal-backdrop"
    >
      <div
        ref={dialogRef}
        className="modal-body"
        role="dialog"
        aria-modal="true"
        aria-labelledby={ariaLabel ? undefined : titleId}
        aria-label={ariaLabel}
        aria-describedby={hasDescription ? ariaDescribedBy : undefined}
      >
        <h2 className="modal-title" id={titleId}>
          {type === "warning" || type === "danger" ? (
            <img src={type === "warning" ? warning : error} alt="" aria-hidden="true" />
          ) : null}
          {title}
        </h2>
        <div className="modal-description" id={descriptionId}>
          {children}
        </div>
        {hasFooter ? (
          <div className="modal-footer">
            {cancelButtonLabel ? (
              <div className="modal-button">
                <Button
                  label={cancelButtonLabel}
                  colorType="subtle"
                  disabled={cancelDisabled}
                  onClick={requestClose}
                />
              </div>
            ) : null}

            {submitButtonLabel ? (
              <div className="modal-button">
                <Button
                  label={submitButtonLabel}
                  colorType={
                    type === "danger" ? "danger" : type === "warning" ? "warning" : "primary"
                  }
                  loading={submitLoading}
                  disabled={submitDisabled}
                  onClick={() => onSubmit?.()}
                />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </div>
  );

  if (portal && typeof document !== "undefined") {
    return createPortal(dialog, document.body);
  }

  return dialog;
};

export default Modal;
