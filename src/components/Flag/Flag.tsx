import React from "react";
import "./style.css";
import Info from "../../images/figma-icons/flag/flag-info.svg";
import Success from "../../images/figma-icons/flag/flag-success.svg";
import Error from "../../images/figma-icons/flag/flag-error.svg";
import Warning from "../../images/figma-icons/flag/flag-warning.svg";
import Close from "../../images/figma-icons/flag/flag-close.svg";
import CloseWarning from "../../images/figma-icons/flag/flag-close-warning.svg";
import ChevronUp from "../../images/figma-icons/global/chevron-up.svg";
import ChevronDown from "../../images/figma-icons/global/chevron-down.svg";

export type FlagKind = "info" | "success" | "warning" | "error";

export type FlagPropsType = {
  kind?: FlagKind;
  /** Omit for the variant icon, pass null to hide it, or pass custom artwork. */
  icon?: React.ReactNode;
  /** Replaces or hides the dismiss artwork without removing the button. */
  closeIcon?: React.ReactNode;
  title?: React.ReactNode;
  description?: React.ReactNode;
  /** Action node rendered at the logical end. */
  action?: React.ReactNode;
  /** Show a close (×) button. */
  closable?: boolean;
  onClose?: () => void;
  closeLabel?: string;
  /** Auto-dismiss after N ms (0 = never; default 0). */
  autoDismiss?: number;
  expandable?: boolean;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onExpandedChange?: (expanded: boolean) => void;
  expandLabel?: string;
  collapseLabel?: string;
  className?: string;
};

const ICONS: Record<FlagKind, string> = {
  info: Info,
  success: Success,
  warning: Warning,
  error: Error,
};

/**
 * Dismissible toast-style message (Figma: Flag). Stacks are the consumer's
 * job; this renders one flag. Errors announce assertively.
 */
const Flag: React.FC<FlagPropsType> = ({
  kind = "info",
  icon,
  closeIcon,
  title,
  description,
  action,
  closable = false,
  onClose,
  closeLabel = "بستن",
  autoDismiss = 0,
  expandable,
  expanded,
  defaultExpanded,
  onExpandedChange,
  expandLabel = "نمایش جزئیات",
  collapseLabel = "پنهان کردن جزئیات",
  className,
}) => {
  const [visible, setVisible] = React.useState(true);
  const [internalExpanded, setInternalExpanded] = React.useState(defaultExpanded ?? false);
  const hasDisclosure = expandable ?? (expanded !== undefined || defaultExpanded !== undefined);
  const isExpanded = expanded ?? internalExpanded;
  const detailsId = React.useId();

  React.useEffect(() => {
    if (!autoDismiss) return;
    const timer = setTimeout(() => {
      setVisible(false);
      onClose?.();
    }, autoDismiss);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoDismiss]);

  if (!visible) return null;
  const isError = kind === "error";

  return (
    <div
      className={`flag flag-${kind} ${className ? className : ""}`.trim()}
      role={hasDisclosure ? undefined : isError ? "alert" : "status"}
      aria-live={hasDisclosure ? undefined : isError ? "assertive" : "polite"}
      aria-atomic={hasDisclosure ? undefined : true}
    >
      {icon !== null && icon !== false ? (
        <span className="flag-icon" aria-hidden="true">
          {icon === undefined ? <img src={ICONS[kind]} width={24} height={24} alt="" /> : icon}
        </span>
      ) : null}
      <div className="flag-body">
        {title ? <p className="flag-title" role={hasDisclosure ? (isError ? "alert" : "status") : undefined}>{title}</p> : null}
        {hasDisclosure ? (
          <div id={detailsId} hidden={!isExpanded}>
            {description ? <p className="flag-description">{description}</p> : null}
            {action ? <span className="flag-action flag-disclosureAction">{action}</span> : null}
          </div>
        ) : description ? <p className="flag-description">{description}</p> : null}
      </div>
      {action && !hasDisclosure ? <span className="flag-action">{action}</span> : null}
      {hasDisclosure ? (
        <button type="button" className="flag-close flag-disclosure" aria-expanded={isExpanded}
          aria-controls={detailsId} aria-label={isExpanded ? collapseLabel : expandLabel}
          onClick={() => {
            if (expanded === undefined) setInternalExpanded(!isExpanded);
            onExpandedChange?.(!isExpanded);
          }}>
          <img src={isExpanded ? ChevronUp : ChevronDown} alt="" width={16} height={16} />
        </button>
      ) : null}
      {closable ? (
        <button
          type="button"
          className="flag-close"
          aria-label={closeLabel}
          onClick={() => {
            setVisible(false);
            onClose?.();
          }}
        >
          {closeIcon !== null && closeIcon !== false ? (
            <span aria-hidden="true">
              {closeIcon === undefined ? (
                <img src={kind === "warning" ? CloseWarning : Close} width={16} height={16} alt="" />
              ) : closeIcon}
            </span>
          ) : null}
        </button>
      ) : null}
    </div>
  );
};

Flag.displayName = "Flag";

export default Flag;
