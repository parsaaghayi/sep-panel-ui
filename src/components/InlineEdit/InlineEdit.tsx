import React, { useEffect, useId, useRef, useState } from "react";
import "./style.css";

export type InlineEditPropsType = {
  /** Current (committed) value. */
  value: string;
  /** Called with the committed value on Enter/blur. */
  onCommit: (value: string) => void;
  /** Called when editing is cancelled (Escape). */
  onCancel?: () => void;
  placeholder?: string;
  disabled?: boolean;
  /** Accessible name of the edit input. */
  "aria-label"?: string;
  className?: string;
};

/**
 * Click-to-edit text (Figma: Inline Edit). Shows the value as plain text;
 * clicking (or Enter/Space when focused) turns it into an input. Enter/blur
 * commits, Escape cancels; Xóa/Cancel restores the previous value.
 */
const InlineEdit = React.forwardRef<HTMLInputElement, InlineEditPropsType>(function InlineEdit(
  { value, onCommit, onCancel, placeholder, disabled = false, "aria-label": ariaLabel, className },
  forwardedRef,
) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const reactId = useId().replace(/:/g, "");
  const inputId = `inline-edit-${reactId}`;

  useEffect(() => {
    if (!editing) setDraft(value);
  }, [value, editing]);

  useEffect(() => {
    if (editing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [editing]);

  const commit = () => {
    setEditing(false);
    onCommit(draft);
  };
  const cancel = () => {
    setDraft(value);
    setEditing(false);
    onCancel?.();
  };

  const setRefs = (node: HTMLInputElement | null) => {
    inputRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  };

  if (!editing) {
    return (
      <button
        type="button"
        className={`inlineEdit-trigger ${disabled ? "disabled" : ""} ${className ? className : ""}`.trim()}
        disabled={disabled}
        aria-label={ariaLabel}
        onClick={() => setEditing(true)}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            setEditing(true);
          }
        }}
      >
        <span className="inlineEdit-value">{value || placeholder || ""}</span>
        <span className="inlineEdit-editIcon" aria-hidden="true">
          ✎
        </span>
      </button>
    );
  }

  return (
    <span className={`inlineEdit-editor ${className ? className : ""}`.trim()}>
      <input
        ref={setRefs}
        id={inputId}
        className="inlineEdit-input"
        type="text"
        value={draft}
        placeholder={placeholder}
        aria-label={ariaLabel}
        onChange={(event) => setDraft(event.target.value)}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            commit();
          } else if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            cancel();
          }
        }}
      />
    </span>
  );
});

InlineEdit.displayName = "InlineEdit";

export default InlineEdit;
