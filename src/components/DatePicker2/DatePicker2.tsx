import * as React from "react";
import { useState } from "react";
import PickerShell from "../DatePicker/PickerShell";
import FigmaCalendar from "./FigmaCalendar";
import { DatePickerProps, PickerOutputValue } from "../DatePicker/types";
import {
  formatForDisplay,
  formatPartialManualEntry,
  makeOutput,
  parseManualEntryDetailed,
  resolveConfig,
  resolveValue,
} from "../DatePicker/valueUtils";

/**
 * DatePicker2 — the Figma-design date picker (ADS Components - RTL →
 * Calendar / Datetime Picker). Same value/manual-entry/portal contract
 * as `DatePicker` (shared types, config and shell), but with the Figma
 * calendar popup: dark day numbers, blue-text selection, muted weekday
 * labels, chevron header. The legacy `DatePicker` is untouched.
 */
function DatePicker2<O extends "date" | "string" = "date">(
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
  const inputId = React.useId();
  const fieldId = shellProps.id ?? `date-picker-2-${inputId.replace(/:/g, "")}`;
  const popupId = `${fieldId}-calendar`;
  const popupOpen = open && !shellProps.disabled && !shellProps.loading && !shellProps.readOnly;

  const internalDate = resolveValue(value ?? null, cfg);
  const displayValue = formatForDisplay(internalDate, cfg);

  return (
    <PickerShell
      {...shellProps}
      id={fieldId}
      popupId={popupId}
      open={popupOpen}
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
        if (result.navigateTo) setManualViewDate(result.navigateTo);
        return phase === "change";
      }}
    >
      {popupOpen && (
        <FigmaCalendar
          id={popupId}
          aria-label={cfg.locale === "fa" ? "تقویم" : "Calendar"}
          calendar={cfg.calendar}
          locale={cfg.locale}
          direction={cfg.direction}
          monthLabel={cfg.monthLabel}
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
            document.getElementById(fieldId)?.focus();
          }}
        />
      )}
    </PickerShell>
  );
}

export default DatePicker2;
