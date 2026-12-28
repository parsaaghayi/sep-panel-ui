import * as React from "react";
import { useState } from "react";
import CalendarCore from "./CalendarCore";
import PickerShell from "./PickerShell";
import {
  RangePickerProps,
  PickerOutputValue,
  DateRange,
  resolveDatePickerLabels,
} from "./types";
import {
  formatForDisplay,
  formatPartialManualEntry,
  makeRangeOutput,
  parseManualEntryDetailed,
  resolveConfig,
  resolveRange,
} from "./valueUtils";
import { addDays, addMonths, startOfDay } from "./calendarUtils";

function RangePicker<O extends "date" | "string" = "date">(
  props: RangePickerProps<O>,
): React.ReactElement {
  const {
    value,
    onChange,
    minDate,
    maxDate,
    separator = "–",
    preset,
    calendar,
    locale,
    direction,
    monthLabel,
    format,
    parseFormat,
    parseCalendar,
    output,
    outputFormat,
    outputCalendar,
    outputLocale,
    labels,
    rangePresets,
    presetsPosition = "end",
    ...shellProps
  } = props;

  const cfg = resolveConfig({
    preset,
    calendar,
    locale,
    direction,
    monthLabel,
    format,
    parseFormat,
    parseCalendar,
    output,
    outputFormat,
    outputCalendar,
    outputLocale,
  });
  const [open, setOpen] = useState(false);
  const [manualViewDate, setManualViewDate] = useState<Date | null>(null);

  const range = resolveRange(value, cfg);
  const startText = formatForDisplay(range.start, cfg);
  const endText = formatForDisplay(range.end, cfg);
  const displayValue =
    startText && endText ? `${startText}${separator}${endText}` : startText || endText || "";

  const emitRange = (selected: DateRange) => {
    setManualViewDate(null);
    onChange?.(makeRangeOutput(selected, cfg) as {
      start: PickerOutputValue<O>;
      end: PickerOutputValue<O>;
    });
    setOpen(false);
  };

  const emitManualRange = (start: Date | null, end: Date | null) => {
    onChange?.(makeRangeOutput({ start, end }, cfg) as {
      start: PickerOutputValue<O>;
      end: PickerOutputValue<O>;
    });
  };

  return (
    <PickerShell
      {...shellProps}
      open={open}
      onOpenChange={setOpen}
      displayValue={displayValue}
      locale={cfg.locale}
      direction={cfg.direction}
      labels={labels}
      formatManualText={(text) =>
        text.split(separator).map((part) => formatPartialManualEntry(part, cfg)).join(separator)
      }
      onManualValueChange={(text, phase) => {
        const trimmed = text.trim();
        if (!trimmed) {
          setManualViewDate(null);
          if (phase === "commit") emitManualRange(null, null);
          return true;
        }
        const parts = trimmed.split(separator).map((part) => part.trim());
        if (parts.length > 2) return phase === "commit" ? false : true;
        const results = parts.map((part) => parseManualEntryDetailed(part, cfg));
        const dates = results.map((result) => (result.kind === "date" ? result.date : null));
        const navTarget =
          results.reduce<Date | undefined>(
            (acc, result) =>
              result.kind === "partial" && result.navigateTo ? result.navigateTo : acc,
            undefined,
          ) ?? (results[0]?.kind === "date" ? results[0].date : undefined);
        if (navTarget) setManualViewDate(navTarget);
        if (phase === "change") {
          // Only emit a complete typed range mid-edit; partial text is pending.
          if (parts.length === 2 && results.every((result) => result.kind === "date")) {
            emitManualRange(dates[0], dates[1]);
          }
          return true;
        }
        if (results.some((result) => result.kind !== "date")) return false;
        emitManualRange(dates[0], dates[1] ?? null);
        return true;
      }}
    >
      {open && (
        <div
          className={
            rangePresets?.length
              ? `datePicker-dropdownRow datePicker-dropdownRow-${presetsPosition}`
              : ""
          }
        >
          <CalendarCore
            calendar={cfg.calendar}
            locale={cfg.locale}
            direction={cfg.direction}
            monthLabel={cfg.monthLabel}
            mode="range"
            initialView="days"
            initialDate={manualViewDate ?? undefined}
            viewDate={manualViewDate}
            range={range}
            minDate={minDate}
            maxDate={maxDate}
            labels={labels}
            onRangeSelect={(selected) => {
              emitRange(selected);
            }}
          />
          {rangePresets?.length ? (
            <div
              className="datePicker-presets"
              role="group"
              aria-label={resolveDatePickerLabels(cfg.locale, labels).presets}
            >
              {rangePresets.map((preset) => {
                const today = startOfDay(new Date());
                const start =
                  preset.unit === "month"
                    ? addMonths(today, -preset.amount, cfg.calendar)
                    : preset.unit === "year"
                      ? addMonths(today, -preset.amount * 12, cfg.calendar)
                      : addDays(today, -preset.amount * (preset.unit === "week" ? 7 : 1));
                const minT = minDate ? startOfDay(minDate) : null;
                const disabled = minT !== null && start < minT;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    className={`datePicker-preset ${disabled ? "datePicker-preset-disabled" : ""}`}
                    disabled={disabled}
                    onClick={() => emitRange({ start, end: today })}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      )}
    </PickerShell>
  );
}

export default RangePicker;