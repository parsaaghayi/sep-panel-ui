import React, { useState } from "react";
import DatePicker2 from "../DatePicker2/DatePicker2";
import TimePicker, { type TimePickerPropsType } from "../TimePicker/TimePicker";
import { getDirection } from "../DatePicker/calendarUtils";
import type { DatePickerProps, Locale } from "../DatePicker/types";
import Calendar from "../../images/figma-icons/global/calendar.svg";
import "./style.css";

export type DatetimePickerValue = {
  date: Date | null;
  time: string | null;
};

export type DatetimePickerPropsType = {
  value?: DatetimePickerValue;
  defaultValue?: DatetimePickerValue;
  onChange?: (value: DatetimePickerValue) => void;
  label?: React.ReactNode;
  locale?: Locale;
  direction?: "rtl" | "ltr";
  portal?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
  dateProps?: Omit<
    DatePickerProps,
    "value" | "onChange" | "output" | "locale" | "direction" | "portal" | "disabled" | "required"
  >;
  timeProps?: Omit<
    TimePickerPropsType,
    | "value"
    | "defaultValue"
    | "onChange"
    | "locale"
    | "direction"
    | "portal"
    | "disabled"
    | "required"
  >;
};

const emptyValue: DatetimePickerValue = { date: null, time: null };

const DatetimePicker: React.FC<DatetimePickerPropsType> = ({
  value,
  defaultValue = emptyValue,
  onChange,
  label,
  locale = "fa",
  direction = getDirection(locale),
  portal = false,
  disabled,
  required,
  className,
  dateProps,
  timeProps,
}) => {
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);
  const current = value ?? uncontrolledValue;
  const change = (next: DatetimePickerValue) => {
    if (current.date?.getTime() === next.date?.getTime() && current.time === next.time) return;
    if (value === undefined) setUncontrolledValue(next);
    onChange?.(next);
  };

  return (
    <fieldset
      className={`datetimePicker ${className ?? ""}`.trim()}
      dir={direction}
      disabled={disabled}
    >
      {label ? <legend className="datetimePicker-legend">{label}</legend> : null}
      <div className="datetimePicker-fields">
        <DatePicker2
          label={locale === "fa" ? "تاریخ" : "Date"}
          lastIconSrc={Calendar}
          fullWidth
          {...dateProps}
          locale={locale}
          direction={direction}
          portal={portal}
          disabled={disabled}
          required={required}
          value={current.date}
          onChange={(date) => change({ ...current, date })}
        />
        <TimePicker
          label={locale === "fa" ? "ساعت" : "Time"}
          {...timeProps}
          locale={locale}
          direction={direction}
          portal={portal}
          disabled={disabled}
          required={required}
          value={current.time}
          onChange={(time) => change({ ...current, time })}
        />
      </div>
    </fieldset>
  );
};

export default DatetimePicker;
