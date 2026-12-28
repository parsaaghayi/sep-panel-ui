import {
  CalendarConfigProps,
  CalendarSystem,
  DateRange,
  DateRangeValue,
  Direction,
  Locale,
  MonthLabelStyle,
  PickerValue,
} from "./types";
import {
  formatDate,
  fromCalendarDate,
  getDirection,
  isValidDate,
  parseDateString,
  startOfDay,
  toEnDigits,
} from "./calendarUtils";

export interface ResolvedConfig {
  calendar: CalendarSystem;
  locale: Locale;
  direction: Direction;
  monthLabel: MonthLabelStyle;
  format: string;
  parseFormat: string;
  parseCalendar: CalendarSystem;
  output: "date" | "string";
  outputFormat: string;
  outputCalendar: CalendarSystem;
  outputLocale: Locale;
}

export function resolveConfig(props: CalendarConfigProps): ResolvedConfig {
  const persianPreset = props.preset === "persian";
  const locale = props.locale ?? "fa";
  const calendar = props.calendar ?? (locale === "fa" ? "jalali" : "gregorian");
  const presetFormat = persianPreset ? "YYYY/MM/DD" : undefined;
  return {
    locale,
    calendar,
    direction: props.direction ?? getDirection(locale),
    monthLabel: props.monthLabel ?? "name",
    format: props.format ?? presetFormat ?? "YYYY/MM/DD",
    parseFormat: props.parseFormat ?? presetFormat ?? "YYYY/MM/DD",
    parseCalendar: props.parseCalendar ?? calendar,
    output: props.output ?? "date",
    outputFormat: props.outputFormat ?? presetFormat ?? "YYYY/MM/DD",
    outputCalendar: props.outputCalendar ?? calendar,
    outputLocale: props.outputLocale ?? locale,
  };
}

/** Legacy lenient parser (separators optional digits per segment). */
function parseManualEntryLegacy(trimmed: string, cfg: ResolvedConfig): Date | undefined {
  const direct = parseDateString(trimmed, cfg.calendar, cfg.locale, cfg.format);
  if (direct) return direct;
  const hasDay = /(^|[^Y])D/.test(cfg.format.replace("DD", "D"));
  const hasMonth = /MMMM|M/.test(cfg.format);
  if (!hasDay && hasMonth) {
    return parseDateString(`${trimmed}/1`, cfg.calendar, cfg.locale, `${cfg.format}/D`) ?? undefined;
  }
  if (!hasDay && !hasMonth) {
    return (
      parseDateString(`${trimmed}/1/1`, cfg.calendar, cfg.locale, `${cfg.format}/M/D`) ?? undefined
    );
  }
  return undefined;
}

export type ManualEntryResult =
  | { kind: "date"; date: Date }
  | { kind: "empty" }
  | { kind: "partial"; navigateTo?: Date }
  | { kind: "invalid" };

const TOKEN_WIDTH: Record<string, number> = { YYYY: 4, YY: 2, MM: 2, DD: 2 };

function tokenYearValue(token: string, raw: string): number {
  const value = parseInt(raw, 10);
  return token === "YY" ? 2000 + value : value;
}

/**
 * Compact digits without separators (e.g. "13720203" for YYYY/MM/DD):
 * segments are sliced by fixed token widths (4-2-2), so a 6-digit string is
 * year+month only — never reinterpreted as year+month+day. A completed
 * segment with an impossible value (month 23, day 40, …) is invalid.
 */
function parseCompactDigits(digits: string, tokens: string[], cfg: ResolvedConfig): ManualEntryResult {
  const widths = tokens.map((token) => TOKEN_WIDTH[token]);
  const total = widths.reduce((sum, width) => sum + width, 0);
  if (digits.length > total) return { kind: "invalid" };

  let year: number | undefined;
  let month: number | undefined;
  let day: number | undefined;
  let cursor = 0;
  for (let i = 0; i < tokens.length; i += 1) {
    const width = widths[i];
    const segment = digits.slice(cursor, cursor + width);
    if (segment.length < width) break; // incomplete segment: rest is prev segment only
    const token = tokens[i];
    if (token === "YYYY" || token === "YY") year = tokenYearValue(token, segment);
    else if (token === "MM") month = parseInt(segment, 10);
    else if (token === "DD") day = parseInt(segment, 10);
    cursor += width;
  }

  if (month !== undefined && (month < 1 || month > 12)) return { kind: "invalid" };
  if (year !== undefined && year < 1) return { kind: "invalid" };

  const complete =
    year !== undefined &&
    (month !== undefined || !tokens.includes("MM")) &&
    (day !== undefined || !tokens.includes("DD"));
  if (complete) {
    const y = year as number;
    const m = month ?? 1;
    const d = day ?? 1;
    if (!isValidDate(y, m, d, cfg.calendar)) return { kind: "invalid" };
    return { kind: "date", date: fromCalendarDate(y, m, d, cfg.calendar) };
  }

  return {
    kind: "partial",
    navigateTo:
      year !== undefined ? fromCalendarDate(year, month ?? 1, 1, cfg.calendar) : undefined,
  };
}

/** Separator/variable-width path: legacy full parse first, then segment analysis. */
function analyzeSegments(en: string, tokens: string[], cfg: ResolvedConfig): ManualEntryResult {
  const groups = en.split(/[^0-9]+/).filter(Boolean);
  if (groups.length === 0) return { kind: "invalid" };
  if (groups.length > tokens.length) return { kind: "invalid" };

  let year: number | undefined;
  let month: number | undefined;
  let day: number | undefined;
  let yearComplete = false;
  for (let i = 0; i < groups.length; i += 1) {
    const token = tokens[i];
    const group = groups[i];
    const width = TOKEN_WIDTH[token];
    const closed = i < groups.length - 1 || width === undefined || group.length >= width;
    if (!closed) continue;
    if (token === "YYYY" || token === "YY") {
      year = tokenYearValue(token, group);
      yearComplete = true;
    } else if (token === "MM" || token === "M") {
      month = parseInt(group, 10);
      if (month < 1 || month > 12) return { kind: "invalid" };
    } else if (token === "DD" || token === "D") {
      day = parseInt(group, 10);
    }
  }
  if (yearComplete && (year as number) < 1) return { kind: "invalid" };

  const allComplete =
    groups.length === tokens.length &&
    tokens.every((token, i) => {
      const width = TOKEN_WIDTH[token];
      return width === undefined || groups[i].length >= width || groups.length - 1 > i;
    });
  if (allComplete && year !== undefined) {
    const m = month ?? 1;
    const d = day ?? 1;
    return isValidDate(year, m, d, cfg.calendar)
      ? { kind: "date", date: fromCalendarDate(year, m, d, cfg.calendar) }
      : { kind: "invalid" };
  }

  return {
    kind: "partial",
    navigateTo: yearComplete
      ? fromCalendarDate(year as number, month ?? 1, 1, cfg.calendar)
      : undefined,
  };
}

/**
 * Parses manually typed text in the display calendar/format, distinguishing
 * complete dates from still-being-typed partials (which carry a navigation
 * target for live calendar updates) and invalid input.
 *
 * - With separators, segments may be variable width ("1372/2/3").
 * - Without separators, digits are sliced by fixed token widths
 *   ("13720203" = 1372/02/03); shorter digit strings are partials and are
 *   never reinterpreted ("137223" is year+month 23 → invalid, not 1372/2/3).
 */
export function parseManualEntryDetailed(text: string, cfg: ResolvedConfig): ManualEntryResult {
  const trimmed = text.trim();
  if (!trimmed) return { kind: "empty" };

  if (cfg.format.includes("MMMM")) {
    const direct = parseDateString(trimmed, cfg.calendar, cfg.locale, cfg.format);
    return direct ? { kind: "date", date: direct } : { kind: "partial" };
  }

  const tokens = cfg.format.match(/YYYY|YY|MMMM|MM|M|DD|D/g) ?? [];
  const en = toEnDigits(trimmed);
  const fixedTokens = tokens.every((token) => token in TOKEN_WIDTH);

  if (fixedTokens && /^[0-9]+$/.test(en)) {
    return parseCompactDigits(en, tokens, cfg);
  }

  const legacy = parseManualEntryLegacy(trimmed, cfg);
  if (legacy) return { kind: "date", date: legacy };
  return analyzeSegments(en, tokens, cfg);
}

/**
 * Parses manually typed text in the display calendar/format.
 * Returns the date, `null` for empty text, or `undefined` when invalid or
 * still incomplete. Formats without a day token (Month/Year pickers) default
 * the missing parts to the first day/month.
 */
export function parseManualEntry(text: string, cfg: ResolvedConfig): Date | null | undefined {
  const result = parseManualEntryDetailed(text, cfg);
  if (result.kind === "date") return result.date;
  if (result.kind === "empty") return null;
  return undefined;
}

const isDigitChar = (ch: string): boolean => /[0-9\u06F0-\u06F9\u0660-\u0669]/.test(ch);

/**
 * Display-only formatting for compact digit entry: while the user types
 * digits consecutively (no separators typed), insert the format's literal
 * separators at fixed token boundaries so the year/month/day segments are
 * visible as they type, e.g. "13721113" -> "1372/11/13" (or "1372-11-13"
 * when the format uses "-"). Text that already contains separators, and
 * variable-width/month-name formats, are returned unchanged.
 */
export function formatPartialManualEntry(text: string, cfg: ResolvedConfig): string {
  if (!text || cfg.format.includes("MMMM")) return text;
  const tokens = cfg.format.match(/YYYY|YY|MM|M|DD|D/g) ?? [];
  if (tokens.length === 0 || tokens.some((token) => !(token in TOKEN_WIDTH))) return text;
  if (![...text].every(isDigitChar)) return text;

  const literals = cfg.format.split(/YYYY|YY|MMMM|MM|M|DD|D/g);
  const separators = tokens.slice(1).map((_, i) => literals[i + 1] ?? "");
  if (separators.some((separator) => separator === "")) return text;

  let out = "";
  let pos = 0;
  tokens.forEach((token, i) => {
    const width = TOKEN_WIDTH[token];
    const segment = text.slice(pos, pos + width);
    out += segment;
    pos += segment.length;
    if (i < tokens.length - 1 && segment.length === width) {
      out += separators[i];
    }
  });
  if (pos < text.length) out += text.slice(pos);
  return out;
}

export function resolveValue(value: PickerValue, cfg: ResolvedConfig): Date | null {
  if (value === null || value === undefined) return null;
  if (value instanceof Date) {
    return isNaN(value.getTime()) ? null : startOfDay(value);
  }
  return parseDateString(value, cfg.parseCalendar, cfg.locale, cfg.parseFormat);
}

export function makeOutput(date: Date | null, cfg: ResolvedConfig): Date | string | null {
  if (!date) return null;
  if (cfg.output === "date") return date;
  return formatDate(date, cfg.outputCalendar, cfg.outputLocale, cfg.outputFormat, cfg.monthLabel);
}

export function formatForDisplay(
  date: Date | null,
  cfg: ResolvedConfig,
  formatOverride?: string,
): string {
  if (!date) return "";
  return formatDate(date, cfg.calendar, cfg.locale, formatOverride ?? cfg.format, cfg.monthLabel);
}

export function resolveRange(
  value: DateRangeValue | null | undefined,
  cfg: ResolvedConfig,
): DateRange {
  return {
    start: value ? resolveValue(value.start, cfg) : null,
    end: value ? resolveValue(value.end, cfg) : null,
  };
}

export function makeRangeOutput(range: DateRange, cfg: ResolvedConfig): DateRangeValue {
  return {
    start: makeOutput(range.start, cfg),
    end: makeOutput(range.end, cfg),
  };
}
