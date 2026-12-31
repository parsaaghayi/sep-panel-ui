import React, { useMemo, useState } from "react";
import SelectInput, { type SelectInputPropsType } from "../SelectInput/SelectInput";
import { getDirection, localizeDigits } from "../DatePicker/calendarUtils";
import type { Locale } from "../DatePicker/types";
import Clock from "../../images/figma-icons/global/clock.svg";

type TimePickerFieldProps = Pick<
  SelectInputPropsType,
  | "id"
  | "label"
  | "hint"
  | "className"
  | "disabled"
  | "required"
  | "portal"
  | "dropdownPosition"
  | "searchable"
  | "aria-label"
  | "aria-describedby"
  | "aria-invalid"
>;

export type TimePickerPropsType = TimePickerFieldProps & {
  /** 24-hour HH:mm using ASCII digits; null clears the value. */
  value?: string | null;
  defaultValue?: string | null;
  onChange?: (value: string | null) => void;
  /** Intervals in minutes, measured from midnight. Defaults to 30. */
  minuteStep?: number;
  locale?: Locale;
  direction?: "rtl" | "ltr";
  placeholder?: string;
};

const validTime = (value: string | null) =>
  value !== null && /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/.test(value);
const toTime = (minutes: number) =>
  `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`;
const ignoreSelection = () => {};

const TimePicker: React.FC<TimePickerPropsType> = ({
  value,
  defaultValue = null,
  onChange,
  minuteStep = 30,
  locale = "fa",
  direction,
  placeholder,
  label,
  "aria-label": ariaLabel,
  ...fieldProps
}) => {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const selected = value === undefined ? uncontrolledValue : value;
  const time = validTime(selected) ? selected : null;
  const step = Number.isFinite(minuteStep)
    ? Math.min(1440, Math.max(1, Math.floor(minuteStep)))
    : 30;
  const options = useMemo(() => {
    const times = Array.from({ length: Math.ceil(1440 / step) }, (_, index) =>
      toTime(index * step),
    );
    if (time && !times.includes(time)) {
      times.push(time);
      times.sort();
    }
    return times.map((item) => ({ value: item, label: localizeDigits(item, locale) }));
  }, [step, time, locale]);
  const fieldLabel = locale === "fa" ? "انتخاب ساعت" : "Select time";

  return (
    <SelectInput
      {...fieldProps}
      label={label}
      aria-label={ariaLabel ?? (label ? undefined : fieldLabel)}
      placeHolder={placeholder ?? fieldLabel}
      direction={direction ?? getDirection(locale)}
      prefix={<img src={Clock} alt="" width={16} height={16} />}
      labels={locale === "en" ? { search: "Search times", noResults: "No times found" } : undefined}
      menuItems={options}
      selectedOption={options.find((option) => option.value === time) ?? null}
      setSelectedOption={ignoreSelection}
      onChange={(option) => {
        const next = option ? String(option.value) : null;
        if (value === undefined) setUncontrolledValue(next);
        onChange?.(next);
      }}
    />
  );
};

export default TimePicker;
