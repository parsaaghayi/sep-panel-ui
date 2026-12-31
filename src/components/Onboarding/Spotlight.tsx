import React, { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useFloatingPosition, type FloatingPlacement } from "../../hooks/useFloatingPosition";
import Onboarding, { type OnboardingPropsType } from "./Onboarding";
import "./spotlight.css";

export type SpotlightPropsType = OnboardingPropsType & {
  trigger: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  portal?: boolean;
  placement?: FloatingPlacement;
  direction?: "rtl" | "ltr";
  dialogLabel?: string;
};

const Spotlight: React.FC<SpotlightPropsType> = ({
  trigger,
  open,
  defaultOpen = false,
  onOpenChange,
  portal = false,
  placement = "auto",
  direction,
  dialogLabel = "راهنمای شروع",
  onComplete,
  onSkip,
  ...onboardingProps
}) => {
  const id = useId();
  const anchorRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const expanded = open ?? uncontrolledOpen;
  const portalled = portal && typeof document !== "undefined";
  const changeOpen = useCallback(
    (next: boolean, restoreFocus = false) => {
      if (open === undefined) setUncontrolledOpen(next);
      onOpenChange?.(next);
      if (restoreFocus) anchorRef.current?.focus();
    },
    [open, onOpenChange],
  );
  const floating = useFloatingPosition({
    open: expanded && portalled,
    anchorRef,
    floatingRef: panelRef,
    placement,
    offset: 8,
    matchAnchorWidth: false,
    onAnchorOutOfView: () => changeOpen(false),
  });

  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!anchorRef.current?.contains(target) && !panelRef.current?.contains(target))
        changeOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [expanded, changeOpen]);

  const panel = expanded && (
    <div
      ref={panelRef}
      className="spotlight-panel"
      id={`${id}-panel`}
      role="dialog"
      aria-label={dialogLabel}
      tabIndex={-1}
      data-placement={placement}
      data-portal={portalled || undefined}
      data-sep-focus-anchor={portalled ? `${id}-trigger` : undefined}
      dir={direction}
      style={portalled ? floating.style : undefined}
    >
      <Onboarding
        {...onboardingProps}
        onComplete={() => {
          onComplete?.();
          changeOpen(false, true);
        }}
        onSkip={() => {
          onSkip?.();
          changeOpen(false, true);
        }}
      />
    </div>
  );
  return (
    <div
      className="spotlight"
      dir={direction}
      onKeyDown={(event) => {
        if (!expanded || event.defaultPrevented) return;
        if (event.key === "Escape") {
          event.preventDefault();
          event.stopPropagation();
          changeOpen(false, true);
        } else if (
          portalled &&
          event.key === "Tab" &&
          !event.shiftKey &&
          event.target === anchorRef.current
        ) {
          event.preventDefault();
          panelRef.current?.focus();
        }
      }}
    >
      <button
        ref={anchorRef}
        id={`${id}-trigger`}
        type="button"
        className="spotlight-trigger"
        aria-haspopup="dialog"
        aria-expanded={expanded}
        aria-controls={expanded ? `${id}-panel` : undefined}
        onClick={() => changeOpen(!expanded)}
      >
        {trigger}
      </button>
      {portalled && panel ? createPortal(panel, document.body) : panel}
    </div>
  );
};

export default Spotlight;
