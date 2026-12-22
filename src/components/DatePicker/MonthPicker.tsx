import * as React from "react";
import { useState } from "react";
import CalendarCore from "./CalendarCore";
import PickerShell from "./PickerShell";
import { MonthPickerProps, PickerOutputValue } from "./types";
import {
  formatForDisplay,
  makeOutput,
  parseManualEntry,
  resolveConfig,
  resolveValue,
} from "./valueUtils";

function MonthPicker<O extends "date" | "string" = "date">(
  props: MonthPickerProps<O>,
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
    format: format ?? "YYYY/MM",
    parseFormat,
    parseCalendar,
    output,
    outputFormat,
    outputCalendar,
    outputLocale,
  });
  const [open, setOpen] = useState(false);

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
      onManualValueChange={(text) => {
        const parsed = parseManualEntry(text, cfg);
        if (parsed === undefined) return false;
        onChange?.(makeOutput(parsed, cfg) as PickerOutputValue<O>);
        return true;
      }}
    >
      {open && (
        <CalendarCore
          calendar={cfg.calendar}
          locale={cfg.locale}
          direction={cfg.direction}
          monthLabel={cfg.monthLabel}
          mode="single"
          initialView="months"
          value={internalDate}
          minDate={minDate}
          maxDate={maxDate}
          labels={labels}
          onSelectMonth={(date) => {
            onChange?.(makeOutput(date, cfg) as PickerOutputValue<O>);
            setOpen(false);
          }}
        />
      )}
    </PickerShell>
  );
}

export default MonthPicker;
