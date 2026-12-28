import * as React from "react";
import { useState } from "react";
import CalendarCore from "./CalendarCore";
import PickerShell from "./PickerShell";
import { DatePickerProps, PickerOutputValue } from "./types";
import {
  formatForDisplay,
  formatPartialManualEntry,
  makeOutput,
  parseManualEntryDetailed,
  resolveConfig,
  resolveValue,
} from "./valueUtils";

function DatePicker<O extends "date" | "string" = "date">(
  props: DatePickerProps<O>,
): React.ReactElement {
  const {
    value,
    onChange,
    minDate,
    maxDate,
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

  const internalDate = resolveValue(value ?? null, cfg);
  const displayValue = formatForDisplay(internalDate, cfg);

  return (
    <PickerShell
      {...shellProps}
      open={open}
      onOpenChange={setOpen}
      displayValue={displayValue}
      locale={cfg.locale}
      direction={cfg.direction}
      labels={labels}
      formatManualText={(text) => formatPartialManualEntry(text, cfg)}
      onManualValueChange={(text, phase) => {
        const result = parseManualEntryDetailed(text, cfg);
        if (result.kind === "invalid") return false;
        if (result.kind === "empty") {
          setManualViewDate(null);
          onChange?.(makeOutput(null, cfg) as PickerOutputValue<O>);
          return true;
        }
        if (result.kind === "date") {
          setManualViewDate(result.date);
          onChange?.(makeOutput(result.date, cfg) as PickerOutputValue<O>);
          return true;
        }
        // Partial (still typing): navigate the calendar live, emit nothing.
        if (result.navigateTo) setManualViewDate(result.navigateTo);
        return phase === "change";
      }}
    >
      {open && (
        <CalendarCore
          calendar={cfg.calendar}
          locale={cfg.locale}
          direction={cfg.direction}
          monthLabel={cfg.monthLabel}
          mode="single"
          initialView="days"
          initialDate={manualViewDate ?? undefined}
          viewDate={manualViewDate}
          value={internalDate}
          minDate={minDate}
          maxDate={maxDate}
          labels={labels}
          onSelectDate={(date) => {
            setManualViewDate(null);
            onChange?.(makeOutput(date, cfg) as PickerOutputValue<O>);
            setOpen(false);
          }}
        />
      )}
    </PickerShell>
  );
}

export default DatePicker;
