import React, { useState, useRef, useEffect, useId } from "react";
import "./style.css";
import useAsyncState from "../../hooks/useAsyncState";

type optionType = {
  label: string;
  value: string | number;
};

export type { optionType as SelectOptionType };

export type SelectInputLabels = {
  /** Default text announced while `loading` is true. */
  loading: string;
  /** Default retry action label in the error state. */
  retry: string;
};

export const defaultSelectInputLabels: SelectInputLabels = {
  loading: "در حال بارگذاری...",
  retry: "تلاش مجدد",
};

type DropdownPositionType =
  | "auto"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "top"
  | "top-start"
  | "top-end";

export type SelectInputPropsType = {
  label?: string;
  iconSrc?: string;
  placeHolder?: string;
  className?: string;
  required?: boolean;
  menuItems: optionType[];
  disabled?: boolean;
  selectedOption: optionType | null;
  /** Called with the selected option (or null to clear), after onChange. Accepts a React state setter. */
  setSelectedOption: React.Dispatch<React.SetStateAction<optionType | null>>;
  /** Called with the selected option (or null), not a DOM event, before setSelectedOption. */
  onChange: (option: optionType | null) => void;
  dropdownPosition?: DropdownPositionType;
  loading?: boolean;
  loadingText?: string;
  errorMessage?: string;
  emptyText?: string;
  onRetry?: () => void;
  retryText?: string;
  /**
   * Override the built-in default strings. `loadingText` and `retryText` still
   * win over these values, so existing callers keep working unchanged.
   */
  labels?: Partial<SelectInputLabels>;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
};

const MENU_ESTIMATED_BOTTOM_OFFSET = 70;
const MENU_ESTIMATED_TOP_OFFSET = 70;

const SelectInput = React.forwardRef<HTMLDivElement, SelectInputPropsType>(({
  label,
  iconSrc,
  className,
  placeHolder,
  required,
  menuItems,
  disabled,
  selectedOption,
  setSelectedOption,
  onChange,
  dropdownPosition,
  loading,
  loadingText,
  errorMessage,
  emptyText,
  onRetry,
  retryText,
  labels,
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
}, ref) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const [resolvedPosition, setResolvedPosition] = useState<
    Exclude<DropdownPositionType, "auto">
  >(dropdownPosition && dropdownPosition !== "auto" ? dropdownPosition : "bottom");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const reactId = useId();
  const baseId = id ?? `select-input-${reactId.replace(/:/g, "")}`;
  const triggerId = baseId;
  const listboxId = `${baseId}-listbox`;
  const statusId = `${baseId}-status`;
  const optionIdPrefix = `${baseId}-option-`;

  const asyncState = useAsyncState({
    loading,
    loadingText,
    errorMessage,
    emptyText,
    onRetry,
    retryText,
    isEmpty: menuItems.length === 0,
    disabled,
    defaultLoadingText: labels?.loading ?? defaultSelectInputLabels.loading,
  });

  const isLoading = asyncState.isLoading;
  const hasError = asyncState.hasError;
  const hasOptions = asyncState.status === "content" && menuItems.length > 0;
  const showEmpty = asyncState.status === "empty";
  const isSelectionBlocked = asyncState.isBlocked;
  const selectableOptions = hasOptions ? menuItems : [];
  const allSelectableCount = hasOptions ? selectableOptions.length + 1 : 0; // +1 for placeholder

  const statusMessage = asyncState.message;

  const describedBy = [ariaDescribedBy, statusMessage ? statusId : undefined]
    .filter(Boolean)
    .join(" ") || undefined;

  function resolvePosition() {
    const requested = dropdownPosition ?? "bottom";
    if (requested !== "auto") {
      setResolvedPosition(requested);
      return;
    }
    if (inputRef.current && typeof window !== "undefined") {
      const rect = inputRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom - MENU_ESTIMATED_BOTTOM_OFFSET;
      const spaceAbove = rect.top - MENU_ESTIMATED_TOP_OFFSET;
      setResolvedPosition(spaceBelow >= spaceAbove ? "bottom" : "top");
    }
  }

  function openMenu() {
    if (disabled) return;
    if (!isOpen) {
      resolvePosition();
      if (hasOptions) {
        const currentIndex = selectedOption
          ? menuItems.findIndex((item) => item.value === selectedOption.value)
          : -1;
        setHighlightedIndex(currentIndex >= 0 ? currentIndex + 1 : 0);
      } else {
        setHighlightedIndex(-1);
      }
    }
    setIsOpen((prev) => !prev);
  }

  function setSelectedOptionValue(option: optionType) {
    if (isSelectionBlocked) return;
    onChange(option);
    setIsOpen(false);
    setSelectedOption(option);
    setHighlightedIndex(-1);
  }

  function setSelectedOptionValueToNull() {
    if (isSelectionBlocked) return;
    onChange(null);
    setIsOpen(false);
    setSelectedOption(null);
    setHighlightedIndex(-1);
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    switch (event.key) {
      case "Enter":
      case " ": // Space
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (hasOptions && highlightedIndex >= 0) {
          if (highlightedIndex === 0) {
            setSelectedOptionValueToNull();
          } else {
            setSelectedOptionValue(menuItems[highlightedIndex - 1]);
          }
        }
        break;

      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (hasOptions && allSelectableCount > 0) {
          setHighlightedIndex((prev) => {
            const safePrev = prev >= 0 && prev < allSelectableCount ? prev : -1;
            const nextIndex = safePrev < allSelectableCount - 1 ? safePrev + 1 : 0;
            scrollToItem(nextIndex);
            return nextIndex;
          });
        }
        break;

      case "ArrowUp":
        event.preventDefault();
        if (isOpen && hasOptions && allSelectableCount > 0) {
          setHighlightedIndex((prev) => {
            const safePrev = prev >= 0 && prev < allSelectableCount ? prev : 0;
            const nextIndex = safePrev > 0 ? safePrev - 1 : allSelectableCount - 1;
            scrollToItem(nextIndex);
            return nextIndex;
          });
        }
        break;

      case "Escape":
        event.preventDefault();
        if (isOpen) {
          setIsOpen(false);
          setHighlightedIndex(-1);
          inputRef.current?.focus();
        }
        break;

      case "Home":
        if (isOpen && hasOptions && allSelectableCount > 0) {
          event.preventDefault();
          setHighlightedIndex(0);
          scrollToItem(0);
        }
        break;

      case "End":
        if (isOpen && hasOptions && allSelectableCount > 0) {
          event.preventDefault();
          const lastIndex = allSelectableCount - 1;
          setHighlightedIndex(lastIndex);
          scrollToItem(lastIndex);
        }
        break;

      case "Tab":
        if (isOpen) {
          setIsOpen(false);
          setHighlightedIndex(-1);
        }
        break;

      default:
        break;
    }
  };

  const scrollToItem = (index: number) => {
    const itemRef = menuItemRefs.current[index];
    if (itemRef && menuRef.current) {
      const menu = menuRef.current;
      const itemTop = itemRef.offsetTop;
      const itemBottom = itemTop + itemRef.offsetHeight;
      const menuTop = menu.scrollTop;
      const menuBottom = menuTop + menu.clientHeight;

      if (itemTop < menuTop) {
        menu.scrollTop = itemTop;
      } else if (itemBottom > menuBottom) {
        menu.scrollTop = itemBottom - menu.clientHeight;
      }
    }
  };

  useEffect(() => {
    if (typeof document === "undefined") return;
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        setHighlightedIndex(-1);
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) {
      setHighlightedIndex(-1);
      menuItemRefs.current = [];
      return;
    }
    if (!hasOptions) {
      setHighlightedIndex(-1);
      menuItemRefs.current = [];
      return;
    }
    setHighlightedIndex((prev) => {
      if (allSelectableCount <= 0) return -1;
      if (prev < 0) return prev;
      if (prev >= allSelectableCount) return allSelectableCount - 1;
      return prev;
    });
  }, [isOpen, hasOptions, allSelectableCount]);

  const activeDescendant =
    isOpen && hasOptions && highlightedIndex >= 0 && highlightedIndex < allSelectableCount
      ? `${optionIdPrefix}${highlightedIndex}`
      : undefined;

  return (
    <div
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      className={`selectInput-container ${disabled ? "disabled" : ""} ${
        className ? className : ""
      }`}
    >
      <div className="selectInput-title">
        <div className="selectInput-title-text" onClick={openMenu}>
          {label}
        </div>
        {required ? (
          <span className="selectInput-title-required" onClick={openMenu}>
            *
          </span>
        ) : null}
      </div>
      <div
        ref={inputRef}
        id={triggerId}
        className="selectInput-input"
        onClick={openMenu}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : 0}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-activedescendant={activeDescendant}
        aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : (label || placeHolder))}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={describedBy}
        aria-invalid={ariaInvalid}
        aria-busy={isLoading || undefined}
        aria-disabled={disabled || undefined}
        aria-required={required || undefined}
      >
        {iconSrc && <img src={iconSrc} alt="first icon for input" />}
        {selectedOption == null ? (
          <div className="selectInput-input-placeholder">{placeHolder}</div>
        ) : (
          <div className="selectInput-input-text">{selectedOption.label}</div>
        )}

        <span className="selectInput-input-dropdownIcon"></span>
      </div>

      {statusMessage ? (
        <div
          id={statusId}
          className="selectInput-status sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {statusMessage}
        </div>
      ) : null}

      {isOpen ? (
        <div ref={menuRef} className={`selectInput-menu ${resolvedPosition}`}>
          <div
            id={listboxId}
            role="listbox"
            className={`selectInput-menu-list ${resolvedPosition}`}
            aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : (label || placeHolder))}
            aria-labelledby={ariaLabelledBy}
            aria-busy={isLoading || undefined}
          >
            {isLoading ? (
              <div className="selectInput-menu-status" aria-disabled="true">
                {asyncState.message}
              </div>
            ) : hasError ? (
              <div className="selectInput-menu-status selectInput-menu-status-error" aria-disabled="true">
                {asyncState.message}
              </div>
            ) : showEmpty ? (
              <div className="selectInput-menu-status" aria-disabled="true">
                {asyncState.message}
              </div>
            ) : (
              <>
                <div
                  ref={(el) => {
                    menuItemRefs.current[0] = el;
                  }}
                  id={`${optionIdPrefix}0`}
                  className={`selectInput-menu-menuItem ${highlightedIndex === 0 ? "highlighted" : ""}`}
                  onClick={() => setSelectedOptionValueToNull()}
                  onMouseEnter={() => setHighlightedIndex(0)}
                  role="option"
                  aria-selected={selectedOption === null}
                >
                  {placeHolder}
                </div>
                {menuItems.map((menuItem: optionType, key: number) => {
                  const itemIndex = key + 1;
                  const isSelected = selectedOption?.value === menuItem.value;
                  return (
                    <div
                      ref={(el) => {
                        menuItemRefs.current[itemIndex] = el;
                      }}
                      id={`${optionIdPrefix}${itemIndex}`}
                      className={`selectInput-menu-menuItem ${
                        highlightedIndex === itemIndex ? "highlighted" : ""
                      } ${isSelected ? "selected" : ""}`}
                      key={itemIndex}
                      onClick={() => setSelectedOptionValue(menuItem)}
                      onMouseEnter={() => setHighlightedIndex(itemIndex)}
                      role="option"
                      aria-selected={isSelected}
                    >
                      {menuItem.label}
                    </div>
                  );
                })}
              </>
            )}
          </div>
          {hasError && onRetry ? (
            <div className="selectInput-menu-retryRow">
              <button
                type="button"
                className="selectInput-menu-retryButton"
                onClick={onRetry}
              >
                {retryText ?? labels?.retry ?? defaultSelectInputLabels.retry}
              </button>
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});

SelectInput.displayName = "SelectInput";

export default SelectInput;
