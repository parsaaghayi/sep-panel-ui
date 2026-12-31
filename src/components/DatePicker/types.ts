import type { ReactNode } from "react";

export type CalendarSystem = "jalali" | "gregorian";
export type Locale = "fa" | "en";

/** Localisable strings rendered by the pickers themselves. Every field is
 *  optional; anything omitted falls back to the `locale` default below, so
 *  existing behaviour (including the English nav labels) is unchanged. */
export interface DatePickerLabels {
  /** Accessible name of the previous-period navigation button. */
  previous: string;
  /** Accessible name of the next-period navigation button. */
  next: string;
  /** Text of the clear-selection button (shown when `clearable`). */
  clear: string;
  /** Default loading message. An explicit `loadingText` prop wins over this. */
  loading: string;
  /** Accessible name of the quick-select presets group (RangePicker). */
  presets: string;
  /** Error shown when manually typed text cannot be parsed as a date. */
  invalidDate?: string;
}

/** Built-in picker strings per locale. Exported so consumers can spread and
 *  translate (or assert) the exact defaults. */
export const defaultDatePickerLabels: Record<Locale, DatePickerLabels> = {
  fa: {
    previous: "قبلی",
    next: "بعدی",
    clear: "پاک کردن",
    loading: "در حال بارگذاری...",
    presets: "پیش‌تنظیم‌های بازه",
    invalidDate: "تاریخ واردشده معتبر نیست",
  },
  en: {
    previous: "previous",
    next: "next",
    clear: "Clear",
    loading: "Loading...",
    presets: "range presets",
    invalidDate: "Invalid date",
  },
};

/** Merges consumer labels over the locale defaults (ignoring `undefined`). */
export function resolveDatePickerLabels(
  locale: Locale,
  labels?: Partial<DatePickerLabels>,
): DatePickerLabels {
  const resolved = { ...defaultDatePickerLabels[locale] };
  if (labels) {
    (Object.keys(resolved) as Array<keyof DatePickerLabels>).forEach((key) => {
      if (labels[key] !== undefined) resolved[key] = labels[key] as string;
    });
  }
  return resolved;
}
export type MonthLabelStyle = "name" | "number";
export type Direction = "rtl" | "ltr";
export type PickerSize = "sm" | "md" | "lg";
export type PickerVariant = "outlined" | "filled" | "standard";
export type PickerColor = "primary" | "secondary" | "error" | "warning" | "success";

/** Where the dropdown/calendar popover opens relative to the input
 *  ("start"/"end" are logical sides that follow the direction:
 *  start = right when rtl, left when ltr). */
export type DropdownPositionType =
  "auto" | "bottom" | "bottom-start" | "bottom-end" | "top" | "top-start" | "top-end";

/** A date expressed inside a specific calendar system */
export interface ComponentDate {
  year: number;
  month: number;
  day: number;
}

export type PickerValue = Date | string | null;

/** The type of value `onChange` emits, derived from the `output` choice */
export type PickerOutputValue<O extends "date" | "string"> = O extends "date"
  ? Date | null
  : string | null;

/**
 * Value-aware configuration shared by all pickers.
 *
 * You can fully decouple what you give the component (`value`), what it shows
 * inside the trigger (`format`), and what it returns (`output`).
 *
 * Examples:
 *  - Show Shamsi but return Miladi:
 *      calendar="jalali" output="string" outputCalendar="gregorian"
 *  - Show Gregorian months with Persian names (ژوئن):
 *      calendar="gregorian" locale="fa" format="YYYY/MMMM/DD"
 *  - Show months as numbers instead of names:
 *      calendar="jalali" monthLabel="number" format="YYYY/MMMM"
 *  - Persian digits in the field but English digits as the value:
 *      locale="fa" output="string" outputLocale="en" format="YYYY-MM-DD"
 */
export interface CalendarConfigProps {
  /** One-prop Persian preset: locale "fa", Jalali calendar, RTL direction and
   *  "YYYY/MM/DD" format defaults. Any explicit prop below overrides the preset. */
  preset?: "persian";
  /** Calendar shown (and by default used for parsing/output) */
  calendar?: CalendarSystem;
  /** Display language: digits, weekday names & Gregorian month names */
  locale?: Locale;
  /** Text direction of the widget; default for both the value and the
   *  placeholder (see `valueDirection` / `placeholderDirection`). */
  direction?: Direction;
  /** How months are written: by localized name or by number ("ماه ۶", "Month 6") */
  monthLabel?: MonthLabelStyle;
  /** Format used to render the selected value inside the trigger */
  format?: string;
  /** Format used to parse a string `value` (default: "YYYY/MM/DD") */
  parseFormat?: string;
  /** Calendar used to parse a string `value` (default: `calendar`) */
  parseCalendar?: CalendarSystem;
  /** What `onChange` emits: a real Date or a formatted string (default: "date") */
  output?: "date" | "string";
  /** Format used to stringify the output when `output === "string"` */
  outputFormat?: string;
  /** Calendar used to render the string output (default: `calendar`) */
  outputCalendar?: CalendarSystem;
  /** Locale used for digits (and month names) in the string output.
   *  Lets you show Persian digits inside the field (`locale="fa"`) while
   *  emitting Latin digits as the value (`outputLocale="en"`). Default: `locale`. */
  outputLocale?: Locale;
  /** Overrides for the built-in picker strings (nav buttons, clear, loading,
   *  presets group). Omitted fields fall back to the `locale` defaults in
   *  `defaultDatePickerLabels`. */
  labels?: Partial<DatePickerLabels>;
}

/** Styling / accessibility props shared by the input-based pickers */
export interface PickerInputProps {
  id?: string;
  /** Label content; any ReactNode. */
  label?: ReactNode;
  /** Persistent description below the field (guidance styling, aria-describedby). */
  hint?: ReactNode;
  className?: string;
  placeholder?: string;
  firstIconSrc?: string;
  lastIconSrc?: string;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  iconPosition?: "start" | "end";
  iconClick?: () => void;
  /** Static decoration rendered inside the box at the logical start, before the
   *  input. Independent of the icon props; both may coexist. */
  prefix?: ReactNode;
  /** Static decoration rendered inside the box at the logical end, after the
   *  input. Wins over the automatic character counter. */
  suffix?: ReactNode;
  /** Direction of the displayed value (input `dir`). Falls back to `direction`. */
  valueDirection?: Direction;
  /** Direction of the placeholder, independent of the value. Falls back to `direction`. */
  placeholderDirection?: Direction;
  /** When set to a finite positive number, an automatic "{current}/{maxLength}"
   *  counter counting the displayed value is shown at the logical end. */
  maxLength?: number;
  /** Opt out of the automatic character counter (default: true when `maxLength` is set). */
  showCharacterCounter?: boolean;
  guidMessage?: string;
  successMessage?: string;
  errorMessage?: string;
  /** Allow typing the date text directly (default: true unless `readOnly`).
   *  Valid typed dates emit `onChange`; invalid text shows `invalidDateMessage`
   *  without emitting. Set false for the legacy pick-only behaviour. */
  manualEntry?: boolean;
  /** Error text for unparseable manually typed dates (defaults to locale label). */
  invalidDateMessage?: string;
  /** Show a × clear button inside the box when a value is present; clicking it
   *  clears text and selection in one go (default: true, unless readOnly/disabled). */
  clearable?: boolean;
  /** `autocomplete` attribute of the date input (default: "off", so browser
   *  autofill suggestions of previously typed dates do not pop up). */
  autoComplete?: string;
  disabled?: boolean;
  readOnly?: boolean;
  required?: boolean;
  size?: PickerSize;
  variant?: PickerVariant;
  color?: PickerColor;
  fullWidth?: boolean;
  "aria-label"?: string;
  "aria-describedby"?: string;
  role?: string;
  /** Disables the trigger and announces that the calendar data is loading. */
  loading?: boolean;
  /** Text announced/shown while `loading` is true. */
  loadingText?: string;
  /** Where the calendar popover opens (default: "bottom"). "auto" picks
   *  the side with more viewport space. */
  dropdownPosition?: DropdownPositionType;
  /** Render the calendar in a portal on `<body>` (fixed positioning, immune
   *  to ancestor `overflow`). Defaults to `false` (legacy inline behaviour).
   *  Useful inside scrollable modal bodies: the popover follows the field
   *  on scroll/resize and closes when the field leaves the viewport. */
  portal?: boolean;
}

export interface DatePickerProps<O extends "date" | "string" = "date">
  extends CalendarConfigProps, PickerInputProps {
  output?: O;
  value?: PickerValue;
  onChange?: (value: PickerOutputValue<O>) => void;
  minDate?: Date;
  maxDate?: Date;
}

export interface DateRangeValue {
  start: PickerValue;
  end: PickerValue;
}

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

/** Unit used by range presets to compute a start date relative to today */
export type RangePresetUnit = "day" | "week" | "month" | "year";

/** A quick-select button shown next to the calendar, e.g. { label: "ماه اخیر", amount: 1, unit: "month" } */
export interface RangePreset {
  /** Button text: "هفته اخیر", "دو هفته اخیر", "ماه اخیر", ... */
  label: string;
  /** How many units back the range starts. End is always today. */
  amount: number;
  /** "week" = amount×7 days; "month"/"year" use real calendar months (30/31/29-day aware) */
  unit: RangePresetUnit;
}

/** Where the preset quick-select buttons are rendered relative to the calendar */
export type RangePresetPosition = "bottom" | "start" | "end";

export interface RangePickerProps<O extends "date" | "string" = "date">
  extends CalendarConfigProps, PickerInputProps {
  output?: O;
  value?: DateRangeValue | null;
  onChange?: (value: { start: PickerOutputValue<O>; end: PickerOutputValue<O> }) => void;
  minDate?: Date;
  maxDate?: Date;
  /** Separator shown between start and end (default: "–") */
  separator?: string;
  /** Quick-select buttons rendered beside the calendar. Clicking one sets
   *  the range from {today - amount·unit} to today (in the display calendar).
   *  Only shown when provided; keep to 1–4 presets. */
  rangePresets?: RangePreset[];
  /** Where the preset buttons appear: "bottom" (row under the calendar),
   *  "start" or "end" side column — logical sides that follow the direction
   *  (start = right when rtl, end = left when rtl). Default: "end". */
  presetsPosition?: RangePresetPosition;
}

export interface DayPickerProps<O extends "date" | "string" = "date"> extends CalendarConfigProps {
  output?: O;
  id?: string;
  className?: string;
  /** Label content; any ReactNode. */
  label?: ReactNode;
  /** Persistent description below the calendar (guidance styling). */
  hint?: ReactNode;
  value?: PickerValue;
  onChange?: (value: PickerOutputValue<O>) => void;
  minDate?: Date;
  maxDate?: Date;
}

export interface MonthPickerProps<O extends "date" | "string" = "date">
  extends CalendarConfigProps, PickerInputProps {
  output?: O;
  value?: PickerValue;
  onChange?: (value: PickerOutputValue<O>) => void;
  minDate?: Date;
  maxDate?: Date;
}

export interface YearPickerProps<O extends "date" | "string" = "date">
  extends CalendarConfigProps, PickerInputProps {
  output?: O;
  value?: PickerValue;
  onChange?: (value: PickerOutputValue<O>) => void;
  minDate?: Date;
  maxDate?: Date;
}

/* ------------------------------------------------------------------ */
/* Internal building blocks                                            */
/* ------------------------------------------------------------------ */

export type CalendarView = "days" | "months" | "years";

export type CalendarSelectEvent = (date: Date) => void;

export interface CalendarCoreProps {
  calendar: CalendarSystem;
  locale: Locale;
  direction: Direction;
  monthLabel?: MonthLabelStyle;
  mode?: "single" | "range";
  /** Selected date (single mode) */
  value?: Date | null;
  /** Selected range (range mode) */
  range?: DateRange | null;
  initialView?: CalendarView;
  /** Where the calendar starts when no value exists (defaults to today) */
  initialDate?: Date | null;
  /** Live navigation target (e.g. from manual typing): when it changes, the
   *  viewed month/year follows it. Manual nav between changes is untouched. */
  viewDate?: Date | null;
  minDate?: Date | null;
  maxDate?: Date | null;
  onSelectDate?: CalendarSelectEvent;
  onSelectMonth?: CalendarSelectEvent;
  onSelectYear?: CalendarSelectEvent;
  onRangeSelect?: (range: DateRange) => void;
  /** Renders inline instead of absolutely positioned popover */
  inline?: boolean;
  className?: string;
  clearable?: boolean;
  onClear?: () => void;
  labels?: Partial<DatePickerLabels>;
}

export interface PickerShellProps extends PickerInputProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Rendered display value inside the input */
  displayValue: string;
  locale: Locale;
  direction: Direction;
  labels?: Partial<DatePickerLabels>;
  children?: ReactNode;
  /** Internal: called with manually typed text; return false when invalid
   *  (shell then shows the invalid-date error and emits nothing further). */
  onManualValueChange?: (text: string, phase: "change" | "commit") => boolean;
  /** Internal: display-only formatting of manually typed text (e.g. inserting
   *  separators into compact digit entry). */
  formatManualText?: (text: string) => string;
  popupId?: string;
}

export interface LocaleConfig {
  months: string[];
  weekDays: string[];
  weekDaysShort: string[];
  direction: Direction;
  firstDayOfWeek: number;
}

export interface JalaliDate {
  year: number;
  month: number;
  day: number;
}
