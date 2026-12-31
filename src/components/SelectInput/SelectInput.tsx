import React, { useState, useRef, useEffect, useId } from "react";
import { createPortal } from "react-dom";
import "./style.css";
import useAsyncState from "../../hooks/useAsyncState";
import { useFloatingPosition, type ResolvedFloatingPlacement } from "../../hooks/useFloatingPosition";
import {
  CharacterCounter,
  hasAdornment,
  resolveInputDirections,
  shouldShowCharacterCounter,
  type InputDirection,
} from "../shared/inputEnhancements";

export type { InputDirection };

type optionType = {
  label: string;
  value: string | number;
  disabled?: boolean;
};

export type { optionType as SelectOptionType };

/** A headed group of options inside the dropdown. */
export type SelectOptionGroupType = {
  label: string;
  options: optionType[];
};

export type { SelectOptionGroupType as SelectGroupType };

/** Flat option or headed group; `menuItems` accepts either (or a mix). */
export type SelectMenuItemType = optionType | SelectOptionGroupType;

export function isSelectOptionGroup(item: SelectMenuItemType): item is SelectOptionGroupType {
  return "options" in item && Array.isArray((item as SelectOptionGroupType).options);
}

/** Flattens grouped/flat menu items to the selectable options, in order. */
export function flattenSelectOptions(items: SelectMenuItemType[]): optionType[] {
  return items.reduce<optionType[]>(
    (acc, item) => (isSelectOptionGroup(item) ? [...acc, ...item.options] : [...acc, item]),
    [],
  );
}

export type SelectInputLabels = {
  /** Default text announced while `loading` is true. */
  loading: string;
  /** Default retry action label in the error state. */
  retry: string;
  /** Placeholder of the built-in search input (searchable mode). */
  search?: string;
  /** Shown when a search matches no options. */
  noResults?: string;
};

export const defaultSelectInputLabels: Required<SelectInputLabels> = {
  loading: "در حال بارگذاری...",
  retry: "تلاش مجدد",
  search: "جستجو...",
  noResults: "نتیجه‌ای یافت نشد",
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
  spacing?: "default" | "compact";
  appearance?: "default" | "subtle";
  /** Label content; any ReactNode. */
  label?: React.ReactNode;
  /** Persistent description below the field (guidance styling, wired to aria-describedby). */
  hint?: React.ReactNode;
  iconSrc?: string;
  /** Default direction for both value and placeholder. Either can be overridden below. */
  direction?: InputDirection;
  /** Direction of the selected value. Falls back to `direction`. */
  valueDirection?: InputDirection;
  /** Direction of the placeholder, independent of the value. Falls back to `direction`. */
  placeholderDirection?: InputDirection;
  /** Static decoration inside the box at the logical start (independent of `iconSrc`). */
  prefix?: React.ReactNode;
  /** Static decoration inside the box at the logical end. Wins over the automatic counter. */
  suffix?: React.ReactNode;
  /** When set to a finite positive number, a "{current}/{maxLength}" counter
   *  counting the selected label is shown at the logical end. */
  maxLength?: number;
  /** Opt out of the automatic character counter (default: true when `maxLength` is set). */
  showCharacterCounter?: boolean;
  placeHolder?: string;
  className?: string;
  required?: boolean;
  /** Flat options and/or headed groups. Flat `{label,value}[]` keeps working unchanged. */
  menuItems: SelectMenuItemType[];
  /** Show a search input pinned at the top of the dropdown, filtering by label. */
  searchable?: boolean;
  /** Placeholder for the built-in search input (defaults to labels.search). */
  searchPlaceholder?: string;
  /** Text shown when a search matches nothing (defaults to labels.noResults). */
  noResultsText?: string;
  disabled?: boolean;
  selectedOption: optionType | null;
  /** Called with the selected option (or null to clear), after onChange. Accepts a React state setter. */
  setSelectedOption: React.Dispatch<React.SetStateAction<optionType | null>>;
  /** Called with the selected option (or null), not a DOM event, before setSelectedOption. */
  onChange: (option: optionType | null) => void;
  dropdownPosition?: DropdownPositionType;
  /** Render the menu in a portal on `<body>` (fixed positioning, immune to
   *  ancestor `overflow`). Defaults to `false` (legacy inline behaviour).
   *  Useful inside scrollable modal bodies: the menu follows the field on
   *  scroll/resize and closes when the field leaves the viewport. */
  portal?: boolean;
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
  hint,
  iconSrc,
  direction,
  spacing,
  appearance,
  valueDirection,
  placeholderDirection,
  prefix,
  suffix,
  maxLength,
  showCharacterCounter,
  className,
  placeHolder,
  required,
  menuItems,
  searchable,
  searchPlaceholder,
  noResultsText,
  disabled,
  selectedOption,
  setSelectedOption,
  onChange,
  dropdownPosition,
  portal = false,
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
  const [searchQuery, setSearchQuery] = useState<string>("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [resolvedPosition, setResolvedPosition] = useState<
    Exclude<DropdownPositionType, "auto">
  >(dropdownPosition && dropdownPosition !== "auto" ? dropdownPosition : "bottom");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const closeMenu = React.useCallback(() => {
    setIsOpen(false);
    setHighlightedIndex(-1);
  }, []);
  const floating = useFloatingPosition({
    open: portal && isOpen,
    anchorRef: inputRef,
    floatingRef: menuRef,
    placement: dropdownPosition,
    onAnchorOutOfView: closeMenu,
  });
  const effectivePosition: ResolvedFloatingPlacement = portal ? floating.placement : resolvedPosition;

  const reactId = useId();
  const baseId = id ?? `select-input-${reactId.replace(/:/g, "")}`;
  const triggerId = baseId;
  const listboxId = `${baseId}-listbox`;
  const statusId = `${baseId}-status`;
  const hintId = `${baseId}-hint`;
  const searchInputId = `${baseId}-search`;
  const optionIdPrefix = `${baseId}-option-`;

  const flatOptions = flattenSelectOptions(menuItems);

  const asyncState = useAsyncState({
    loading,
    loadingText,
    errorMessage,
    emptyText,
    onRetry,
    retryText,
    isEmpty: flatOptions.length === 0,
    disabled,
    defaultLoadingText: labels?.loading ?? defaultSelectInputLabels.loading,
  });

  const isLoading = asyncState.isLoading;
  const hasError = asyncState.hasError;
  const hasOptions = asyncState.status === "content" && flatOptions.length > 0;
  const showEmpty = asyncState.status === "empty";
  const isSelectionBlocked = asyncState.isBlocked;

  useEffect(() => {
    if (portal && isOpen && searchable && hasOptions && floating.style.visibility === "visible") {
      searchInputRef.current?.focus();
    }
  }, [portal, isOpen, searchable, hasOptions, floating.style.visibility]);

  const matchesSearch = (option: optionType) =>
    !searchable ||
    !searchQuery.trim() ||
    option.label.toLocaleLowerCase().includes(searchQuery.trim().toLocaleLowerCase());
  const visibleOptions = hasOptions ? flatOptions.filter(matchesSearch) : [];
  const showNoResults = Boolean(searchable && searchQuery.trim() && hasOptions && visibleOptions.length === 0);
  const allSelectableCount = hasOptions && visibleOptions.length > 0 ? visibleOptions.length + 1 : 0; // +1 for placeholder

  const statusMessage = asyncState.message;
  const stringLabel = typeof label === "string" ? label : undefined;

  const describedBy =
    [ariaDescribedBy, hint ? hintId : undefined, statusMessage ? statusId : undefined]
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
          ? flatOptions.findIndex((item) => item.value === selectedOption.value)
          : -1;
        setHighlightedIndex(currentIndex >= 0 ? currentIndex + 1 : 0);
      }
      setIsOpen(true);
    } else {
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  }

  function setSelectedOptionValue(option: optionType) {
    if (isSelectionBlocked || option.disabled) return;
    if (searchInputRef.current === document.activeElement) inputRef.current?.focus();
    onChange(option);
    setIsOpen(false);
    setSelectedOption(option);
    setHighlightedIndex(-1);
  }

  function setSelectedOptionValueToNull() {
    if (isSelectionBlocked) return;
    if (searchInputRef.current === document.activeElement) inputRef.current?.focus();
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
          } else if (visibleOptions[highlightedIndex - 1]) {
            setSelectedOptionValue(visibleOptions[highlightedIndex - 1]);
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
        if (isOpen) {
          event.preventDefault();
          event.stopPropagation();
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

  const handleSearchKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    event.stopPropagation();
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (hasOptions && allSelectableCount > 0) {
        setHighlightedIndex((prev) => {
          const safePrev = prev >= 0 && prev < allSelectableCount ? prev : -1;
          const nextIndex = safePrev < allSelectableCount - 1 ? safePrev + 1 : 0;
          scrollToItem(nextIndex);
          return nextIndex;
        });
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (hasOptions && allSelectableCount > 0) {
        setHighlightedIndex((prev) => {
          const safePrev = prev >= 0 && prev < allSelectableCount ? prev : 0;
          const nextIndex = safePrev > 0 ? safePrev - 1 : allSelectableCount - 1;
          scrollToItem(nextIndex);
          return nextIndex;
        });
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (hasOptions && highlightedIndex >= 0) {
        if (highlightedIndex === 0) setSelectedOptionValueToNull();
        else if (visibleOptions[highlightedIndex - 1])
          setSelectedOptionValue(visibleOptions[highlightedIndex - 1]);
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
      setHighlightedIndex(-1);
      inputRef.current?.focus();
    } else if (event.key === "Tab") {
      setIsOpen(false);
      setHighlightedIndex(-1);
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(event.target.value);
    setHighlightedIndex(event.target.value.trim() ? 1 : 0);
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
      const target = event.target as Node;
      const insideContainer = containerRef.current?.contains(target);
      const insideTrigger = inputRef.current?.contains(target);
      const insideMenu = menuRef.current?.contains(target);
      // Portal clicks land outside the container in the DOM; ignore them so
      // selecting an option (or clicking inside the menu) never closes first.
      // Trigger clicks are exempt too: openMenu handles toggling.
      if (!insideContainer && !insideTrigger && !insideMenu) {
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
    if (!hasOptions || showNoResults) {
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
  }, [isOpen, hasOptions, allSelectableCount, showNoResults]);

  useEffect(() => {
    if (!isOpen) setSearchQuery("");
  }, [isOpen]);

  useEffect(() => {
    if (portal && isOpen) floating.update();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [portal, isOpen, visibleOptions.length]);

  const {
    valueDirection: resolvedValueDirection,
    placeholderDirection: resolvedPlaceholderDirection,
  } = resolveInputDirections(direction, valueDirection, placeholderDirection);
  const showCounter = shouldShowCharacterCounter(maxLength, showCharacterCounter, suffix);
  const displayedLength = selectedOption ? String(selectedOption.label).length : 0;

  const activeDescendant =
    isOpen && hasOptions && highlightedIndex >= 0 && highlightedIndex < allSelectableCount
      ? `${optionIdPrefix}${highlightedIndex}`
      : undefined;

  let visibleItemIndex = 0;
  const renderedMenuItems = menuItems.reduce<React.ReactNode[]>((acc, item, groupKey) => {
    const renderOption = (option: optionType, key: string) => {
      visibleItemIndex += 1;
      const itemIndex = visibleItemIndex;
      const isSelected = selectedOption?.value === option.value;
      return (
        <div
          ref={(el) => {
            menuItemRefs.current[itemIndex] = el;
          }}
          id={`${optionIdPrefix}${itemIndex}`}
          className={`selectInput-menu-menuItem ${
            highlightedIndex === itemIndex ? "highlighted" : ""
          } ${isSelected ? "selected" : ""} ${option.disabled ? "selectInput-menu-menuItem-disabled" : ""}`}
          key={key}
          onClick={() => !option.disabled && setSelectedOptionValue(option)}
          onMouseEnter={() => !option.disabled && setHighlightedIndex(itemIndex)}
          role="option"
          aria-selected={isSelected}
          aria-disabled={option.disabled || undefined}
        >
          {option.label}
        </div>
      );
    };
    if (isSelectOptionGroup(item)) {
      const opts = item.options.filter(matchesSearch);
      if (opts.length === 0) return acc;
      return [
        ...acc,
        <div key={`group-${groupKey}`} className="selectInput-menu-groupLabel" role="presentation">
          {item.label}
        </div>,
        ...opts.map((option, optionIndex) => renderOption(option, `g${groupKey}-${optionIndex}`)),
      ];
    }
    if (!matchesSearch(item)) return acc;
    return [...acc, renderOption(item, `f${groupKey}`)];
  }, []);

  const triggerAndStatus = (
    <>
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
        {iconSrc && <img src={iconSrc} alt="first icon for input" />}
        {hasAdornment(prefix) && (
          <span aria-hidden="true" className="selectInput-prefix sep-input-prefix">
            {prefix}
          </span>
        )}
        {selectedOption == null ? (
          <div
            className="selectInput-input-placeholder"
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
            className="selectInput-input-text"
            dir={resolvedValueDirection}
            data-value-direction={resolvedValueDirection}
            style={
              resolvedValueDirection
                ? { direction: resolvedValueDirection, textAlign: "start" as const }
                : undefined
            }
          >
            {selectedOption.label}
          </div>
        )}
        {hasAdornment(suffix) ? (
          <span aria-hidden="true" className="selectInput-suffix sep-input-suffix">
            {suffix}
          </span>
        ) : showCounter && maxLength !== undefined ? (
          <CharacterCounter
            currentLength={displayedLength}
            maxLength={maxLength}
            className="selectInput-characterCounter selectInput-charCounter"
          />
        ) : null}

        <span className="selectInput-input-dropdownIcon"></span>
      </div>

      {hint ? (
        <p className="selectInput-hint" id={hintId}>
          {hint}
        </p>
      ) : null}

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
    </>
  );

  const portalMenu = isOpen ? (
        <div
          ref={menuRef}
          data-portal={portal || undefined}
          data-sep-focus-anchor={portal ? triggerId : undefined}
          className={`selectInput-menu ${portal ? `selectInput-menu-portal ${effectivePosition}` : resolvedPosition}`}
          style={portal ? floating.style : undefined}
        >
          {searchable && hasOptions ? (
            <div className="selectInput-searchRow">
              <input
                ref={searchInputRef}
                id={searchInputId}
                type="text"
                className="selectInput-searchInput"
                placeholder={
                  searchPlaceholder ?? labels?.search ?? defaultSelectInputLabels.search
                }
                aria-label={
                  searchPlaceholder ?? labels?.search ?? defaultSelectInputLabels.search
                }
                value={searchQuery}
                onChange={handleSearchChange}
                onKeyDown={handleSearchKeyDown}
                autoFocus={!portal}
                dir={resolvedPlaceholderDirection ?? resolvedValueDirection}
                style={
                  resolvedPlaceholderDirection
                    ? { direction: resolvedPlaceholderDirection, textAlign: "start" as const }
                    : undefined
                }
              />
            </div>
          ) : null}
          <div
            id={listboxId}
            role="listbox"
            className={`selectInput-menu-list ${resolvedPosition}`}
            aria-label={ariaLabel ?? (ariaLabelledBy ? undefined : (stringLabel || placeHolder))}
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
            ) : showNoResults ? (
              <div className="selectInput-menu-status selectInput-menu-noResults" aria-disabled="true">
                {noResultsText ?? labels?.noResults ?? defaultSelectInputLabels.noResults}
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
                {renderedMenuItems}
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
  ) : null;

  const body = (
    <div
      ref={(node) => {
        containerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) ref.current = node;
      }}
      data-spacing={spacing}
      data-appearance={appearance}
      className={`selectInput-container ${disabled ? "disabled" : ""} ${
        className ? className : ""
      } ${
        resolvedPlaceholderDirection
          ? `selectInput-placeholder-${resolvedPlaceholderDirection} selectInput-placeholderDirection-${resolvedPlaceholderDirection} placeholder-${resolvedPlaceholderDirection}`
          : ""
      } ${resolvedValueDirection ? `selectInput-value-${resolvedValueDirection}` : ""}`}
      style={resolvedValueDirection ? { direction: resolvedValueDirection } : undefined}
      data-value-direction={resolvedValueDirection}
      data-placeholder-direction={resolvedPlaceholderDirection}
    >{triggerAndStatus}{!portal ? portalMenu : null}</div>
  );

  if (portal && portalMenu && typeof document !== "undefined") {
    return (
      <>
        {body}
        {createPortal(portalMenu, document.body)}
      </>
    );
  }
  return body;
});

SelectInput.displayName = "SelectInput";

export default SelectInput;
