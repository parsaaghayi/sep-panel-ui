import React from "react";
import "./style.css";
import Info from "../../images/figma-icons/flag/flag-info.svg";
import Success from "../../images/figma-icons/flag/flag-success.svg";
import Error from "../../images/figma-icons/flag/flag-error.svg";
import Warning from "../../images/figma-icons/flag/flag-warning.svg";
import Close from "../../images/figma-icons/flag/flag-close.svg";
import CloseWarning from "../../images/figma-icons/flag/flag-close-warning.svg";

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
  className,
}) => {
  const [visible, setVisible] = React.useState(true);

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
      role={isError ? "alert" : "status"}
      aria-live={isError ? "assertive" : "polite"}
      aria-atomic="true"
    >
      {icon !== null && icon !== false ? (
        <span className="flag-icon" aria-hidden="true">
          {icon === undefined ? <img src={ICONS[kind]} width={24} height={24} alt="" /> : icon}
        </span>
      ) : null}
      <div className="flag-body">
        {title ? <p className="flag-title">{title}</p> : null}
        {description ? <p className="flag-description">{description}</p> : null}
      </div>
      {action ? <span className="flag-action">{action}</span> : null}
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
