import React, { useState, useRef, useEffect, useId } from "react";
import "./style.css";
import useAsyncState from "../../hooks/useAsyncState";
import Checkbox from "../Checkbox";
import {
  flattenSelectOptions,
  isSelectOptionGroup,
  type SelectMenuItemType,
  type SelectOptionType,
} from "../SelectInput/SelectInput";
import { resolveInputDirections, type InputDirection } from "../shared/inputEnhancements";

export type { InputDirection };
export type { SelectMenuItemType, SelectOptionType };

export type MultiSelectLabels = {
  /** Default text announced while `loading` is true. */
  loading: string;
  /** Prefix of the accessible name of a chip's remove button. */
  remove: string;
};

export const defaultMultiSelectLabels: Required<MultiSelectLabels> = {
  loading: "در حال بارگذاری...",
  remove: "حذف",
};

type DropdownPositionType =
  | "auto"
  | "bottom"
  | "bottom-start"
  | "bottom-end"
  | "top"
  | "top-start"
  | "top-end";

export type MultiSelectPropsType = {
  spacing?: "default" | "compact";
  appearance?: "default" | "subtle";
  /** Label content; any ReactNode. */
  label?: React.ReactNode;
  /** Persistent description below the field (guidance styling, aria-describedby). */
  hint?: React.ReactNode;
  iconSrc?: string;
  /** Default direction for both value and placeholder. */
  direction?: InputDirection;
  /** Direction of the selected values. Falls back to `direction`. */
  valueDirection?: InputDirection;
  /** Direction of the placeholder, independent of the value. Falls back to `direction`. */
  placeholderDirection?: InputDirection;
  placeHolder?: string;
  className?: string;
  required?: boolean;
  /** Flat options and/or headed groups — same type as SelectInput. */
  menuItems: SelectMenuItemType[];
  disabled?: boolean;
  /** Currently selected options (controlled). */
  selectedOptions: SelectOptionType[];
  /** Called with the next selected options, before `setSelectedOptions`. */
  onChange: (options: SelectOptionType[]) => void;
  /** Setter for the selected options; accepts a React state setter. */
  setSelectedOptions: React.Dispatch<React.SetStateAction<SelectOptionType[]>>;
  dropdownPosition?: DropdownPositionType;
  loading?: boolean;
  loadingText?: string;
  errorMessage?: string;
  emptyText?: string;
  labels?: Partial<MultiSelectLabels>;
  id?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
  "aria-describedby"?: string;
  "aria-invalid"?: React.AriaAttributes["aria-invalid"];
};

const MENU_ESTIMATED_BOTTOM_OFFSET = 70;
const MENU_ESTIMATED_TOP_OFFSET = 70;

const MultiSelect = React.forwardRef<HTMLDivElement, MultiSelectPropsType>(({
  label,
  hint,
  iconSrc,
  direction,
  spacing,
  appearance,
  valueDirection,
  placeholderDirection,
  placeHolder,
  className,
  required,
  menuItems,
  disabled,
  selectedOptions,
  onChange,
  setSelectedOptions,
  dropdownPosition,
  loading,
  loadingText,
  errorMessage,
  emptyText,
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
  const baseId = id ?? `multi-select-${reactId.replace(/:/g, "")}`;
  const triggerId = baseId;
  const listboxId = `${baseId}-listbox`;
  const statusId = `${baseId}-status`;
  const hintId = `${baseId}-hint`;
  const optionIdPrefix = `${baseId}-option-`;

  const flatOptions = flattenSelectOptions(menuItems);

  const asyncState = useAsyncState({
    loading,
    loadingText,
    errorMessage,
    emptyText,
    isEmpty: flatOptions.length === 0,
    disabled,
    defaultLoadingText: labels?.loading ?? defaultMultiSelectLabels.loading,
  });

  const isLoading = asyncState.isLoading;
  const hasError = asyncState.hasError;
  const hasOptions = asyncState.status === "content" && flatOptions.length > 0;
  const showEmpty = asyncState.status === "empty";
  const isSelectionBlocked = asyncState.isBlocked;
  const selectableCount = hasOptions ? flatOptions.length : 0;

  const statusMessage = asyncState.message;
  const stringLabel = typeof label === "string" ? label : undefined;

  const describedBy =
    [ariaDescribedBy, hint ? hintId : undefined, statusMessage ? statusId : undefined]
      .filter(Boolean)
      .join(" ") || undefined;

  const isSelected = (option: SelectOptionType) =>
    selectedOptions.some((selected) => selected.value === option.value);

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
      setHighlightedIndex(hasOptions ? 0 : -1);
    }
    setIsOpen((prev) => !prev);
  }

  function closeMenu() {
    setIsOpen(false);
    setHighlightedIndex(-1);
  }

  function emitNext(next: SelectOptionType[]) {
    if (isSelectionBlocked) return;
    onChange(next);
    setSelectedOptions(next);
  }

  function toggleOption(option: SelectOptionType, nextChecked?: boolean) {
    if (isSelectionBlocked || option.disabled) return;
    const selected = isSelected(option);
    const shouldSelect = nextChecked ?? !selected;
    if (shouldSelect && !selected) {
      emitNext([...selectedOptions, option]);
    } else if (!shouldSelect && selected) {
      emitNext(selectedOptions.filter((item) => item.value !== option.value));
    }
  }

  function removeOption(option: SelectOptionType) {
    if (isSelectionBlocked || option.disabled) return;
    emitNext(selectedOptions.filter((item) => item.value !== option.value));
  }

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (disabled) return;

    switch (event.key) {
      case "Enter":
      case " ":
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (hasOptions && highlightedIndex >= 0 && flatOptions[highlightedIndex]) {
          toggleOption(flatOptions[highlightedIndex]);
        }
        break;

      case "ArrowDown":
        event.preventDefault();
        if (!isOpen) {
          openMenu();
        } else if (hasOptions && selectableCount > 0) {
          setHighlightedIndex((prev) => {
            const safePrev = prev >= 0 && prev < selectableCount ? prev : -1;
            const nextIndex = safePrev < selectableCount - 1 ? safePrev + 1 : 0;
            scrollToItem(nextIndex);
            return nextIndex;
          });
        }
        break;

      case "ArrowUp":
        event.preventDefault();
        if (isOpen && hasOptions && selectableCount > 0) {
          setHighlightedIndex((prev) => {
            const safePrev = prev >= 0 && prev < selectableCount ? prev : 0;
            const nextIndex = safePrev > 0 ? safePrev - 1 : selectableCount - 1;
            scrollToItem(nextIndex);
            return nextIndex;
          });
        }
        break;

      case "Escape":
        if (isOpen) {
          event.preventDefault();
          closeMenu();
          inputRef.current?.focus();
        }
        break;

      case "Home":
        if (isOpen && hasOptions && selectableCount > 0) {
          event.preventDefault();
          setHighlightedIndex(0);
          scrollToItem(0);
        }
        break;

      case "End":
        if (isOpen && hasOptions && selectableCount > 0) {
          event.preventDefault();
          const lastIndex = selectableCount - 1;
          setHighlightedIndex(lastIndex);
          scrollToItem(lastIndex);
        }
        break;

      case "Tab":
        if (isOpen) closeMenu();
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
        closeMenu();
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
      if (selectableCount <= 0) return -1;
      if (prev < 0) return 0;
      if (prev >= selectableCount) return selectableCount - 1;
      return prev;
    });
  }, [isOpen, hasOptions, selectableCount]);

  const {
    valueDirection: resolvedValueDirection,
    placeholderDirection: resolvedPlaceholderDirection,
  } = resolveInputDirections(direction, valueDirection, placeholderDirection);

  const activeDescendant =
    isOpen && hasOptions && highlightedIndex >= 0 && highlightedIndex < selectableCount
      ? `${optionIdPrefix}${highlightedIndex}`
      : undefined;

  let visibleItemIndex = -1;
  const renderedMenuItems = menuItems.reduce<React.ReactNode[]>((acc, item, groupKey) => {
    const renderOption = (option: SelectOptionType, key: string) => {
      visibleItemIndex += 1;
      const itemIndex = visibleItemIndex;
      const checked = isSelected(option);
      return (
        <div
          ref={(el) => {
            menuItemRefs.current[itemIndex] = el;
          }}
          id={`${optionIdPrefix}${itemIndex}`}
          className={`multiSelect-menu-menuItem ${
            highlightedIndex === itemIndex ? "highlighted" : ""
          } ${checked ? "selected" : ""} ${option.disabled ? "multiSelect-menu-menuItem-disabled" : ""}`}
          key={key}
          onClick={() => toggleOption(option)}
          onMouseEnter={() => !option.disabled && setHighlightedIndex(itemIndex)}
          role="option"
          aria-selected={checked}
          aria-disabled={option.disabled || undefined}
        >
          <span
            onClick={(event) => event.stopPropagation()}
            onMouseEnter={(event) => event.stopPropagation()}
          >
            <Checkbox
              id={`${optionIdPrefix}${itemIndex}-checkbox`}
              label={option.label}
              checked={checked}
              disabled={option.disabled || isSelectionBlocked}
              onChange={(nextChecked) =>
                toggleOption(option, typeof nextChecked === "boolean" ? nextChecked : undefined)
              }
            />
          </span>
        </div>
      );
    };
    if (isSelectOptionGroup(item)) {
      if (item.options.length === 0) return acc;
      return [
        ...acc,
        <div key={`group-${groupKey}`} className="multiSelect-menu-groupLabel" role="presentation">
          {item.label}
        </div>,
        ...item.options.map((option, optionIndex) =>
          renderOption(option, `g${groupKey}-${optionIndex}`),
        ),
      ];
    }
    return [...acc, renderOption(item, `f${groupKey}`)];
  }, []);

  return (
    <div
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-spacing={spacing}
      data-appearance={appearance}
      className={`multiSelect-container ${disabled ? "disabled" : ""} ${
        className ? className : ""
      } ${
        resolvedPlaceholderDirection
          ? `multiSelect-placeholder-${resolvedPlaceholderDirection} multiSelect-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
          : ""
      } ${resolvedValueDirection ? `multiSelect-value-${resolvedValueDirection}` : ""}`}
      style={resolvedValueDirection ? { direction: resolvedValueDirection } : undefined}
      data-value-direction={resolvedValueDirection}
      data-placeholder-direction={resolvedPlaceholderDirection}
    >
      <div className="multiSelect-title">
        <div className="multiSelect-title-text" onClick={openMenu}>
          {label}
        </div>
        {required ? (
          <span className="multiSelect-title-required" onClick={openMenu}>
            *
          </span>
        ) : null}
      </div>
      <div
        ref={inputRef}
        id={triggerId}
        className="multiSelect-input"
        onClick={openMenu}
        onKeyDown={handleKeyDown}
        tabIndex={disabled ? -1 : 0}
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-activedescendant={activeDescendant}
        aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : (stringLabel || placeHolder))}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={describedBy}
        aria-invalid={ariaInvalid}
        aria-busy={isLoading || undefined}
        aria-disabled={disabled || undefined}
        aria-required={required || undefined}
        dir={resolvedValueDirection}
        data-value-direction={resolvedValueDirection}
        data-placeholder-direction={resolvedPlaceholderDirection}
      >
        {iconSrc && <img src={iconSrc} alt="" aria-hidden="true" />}
        {selectedOptions.length === 0 ? (
          <div
            className="multiSelect-input-placeholder"
            dir={resolvedPlaceholderDirection}
            data-placeholder-direction={resolvedPlaceholderDirection}
            style={
              resolvedPlaceholderDirection
                ? { direction: resolvedPlaceholderDirection, textAlign: "start" as const }
                : undefined
            }
          >
            {placeHolder}
          </div>
        ) : (
          <div
            className="multiSelect-chips"
            dir={resolvedValueDirection}
            data-value-direction={resolvedValueDirection}
          >
            {selectedOptions.map((option) => (
              <span key={String(option.value)} className="multiSelect-chip">
                <span className="multiSelect-chip-label">{option.label}</span>
                <button
                  type="button"
                  className="multiSelect-chip-remove"
                  aria-label={`${labels?.remove ?? defaultMultiSelectLabels.remove} ${option.label}`}
                  aria-disabled={disabled || isSelectionBlocked || option.disabled || undefined}
                  onClick={(event) => {
                    event.stopPropagation();
                    removeOption(option);
                  }}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <span className="multiSelect-input-dropdownIcon"></span>
      </div>

      {hint ? (
        <p className="multiSelect-hint" id={hintId}>
          {hint}
        </p>
      ) : null}

      {statusMessage ? (
        <div
          id={statusId}
          className="multiSelect-status sr-only"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        >
          {statusMessage}
        </div>
      ) : null}

      {isOpen ? (
        <div ref={menuRef} className={`multiSelect-menu ${resolvedPosition}`}>
          <div
            id={listboxId}
            role="listbox"
            aria-multiselectable="true"
            className={`multiSelect-menu-list ${resolvedPosition}`}
            aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : (stringLabel || placeHolder))}
            aria-labelledby={ariaLabelledBy}
            aria-busy={isLoading || undefined}
          >
            {isLoading ? (
              <div className="multiSelect-menu-status" aria-disabled="true">
                {asyncState.message}
              </div>
            ) : hasError ? (
              <div className="multiSelect-menu-status multiSelect-menu-status-error" aria-disabled="true">
                {asyncState.message}
              </div>
            ) : showEmpty ? (
              <div className="multiSelect-menu-status" aria-disabled="true">
                {asyncState.message}
              </div>
            ) : (
              renderedMenuItems
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
});

MultiSelect.displayName = "MultiSelect";

export default MultiSelect;
