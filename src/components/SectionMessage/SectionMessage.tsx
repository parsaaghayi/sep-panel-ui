import React from "react";
import "./style.css";
import Info from "./../../images/info.svg";
import Success from "./../../images/success.svg";
import Error from "./../../images/error.svg";
import Warning from "./../../images/warning.svg";
import Change from "../../images/figma-icons/global/info.svg";

export type SectionMessageKind = "info" | "success" | "warning" | "error" | "change";

export type SectionMessagePropsType = {
  kind?: SectionMessageKind;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Action node rendered at the logical end. */
  action?: React.ReactNode;
  className?: string;
};

const ICONS: Record<SectionMessageKind, string> = {
  info: Info,
  success: Success,
  warning: Warning,
  error: Error,
  change: Change,
};

/**
 * Section-level message panel (Figma: Section Message). Wider variant of
 * Banner with title + description + action slots.
 */
const SectionMessage: React.FC<SectionMessagePropsType> = ({
  kind = "info",
  title,
  description,
  action,
  className,
}) => {
  const isError = kind === "error";
  return (
    <div
      className={`sectionMessage sectionMessage-${kind} ${className ? className : ""}`.trim()}
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      <img className="sectionMessage-icon" src={ICONS[kind]} alt="" aria-hidden="true" />
      <div className="sectionMessage-body">
        {title ? <h3 className="sectionMessage-title">{title}</h3> : null}
        {description ? <p className="sectionMessage-description">{description}</p> : null}
      </div>
      {action ? <span className="sectionMessage-action">{action}</span> : null}
    </div>
  );
};

SectionMessage.displayName = "SectionMessage";

export default SectionMessage;
