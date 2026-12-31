import * as React from "react";
import { useEffect, useRef, useState } from "react";
import {
  CalendarView,
  CalendarSystem,
  ComponentDate,
  Locale,
  MonthLabelStyle,
  resolveDatePickerLabels,
  DatePickerLabels,
} from "../DatePicker/types";
import {
  fromCalendarDate,
  getDaysInMonth,
  getFirstDayOfWeek,
  getMonthLabel,
  getWeekDayLabels,
  getWeekdayIndex,
  isSameDay,
  localizeDigits,
  startOfDay,
  toCalendarDate,
  todayIn,
  getDirection,
} from "../DatePicker/calendarUtils";
import "./style.css";

const CELLS = 42; // 6 rows × 7 days

export interface FigmaCalendarProps {
  calendar: CalendarSystem;
  locale: Locale;
  direction?: "rtl" | "ltr";
  monthLabel?: MonthLabelStyle;
  value?: Date | null;
  initialDate?: Date | null;
  viewDate?: Date | null;
  minDate?: Date | null;
  maxDate?: Date | null;
  labels?: Partial<DatePickerLabels>;
  onSelectDate?: (date: Date) => void;
  className?: string;
  id?: string;
  "aria-label"?: string;
}

/**
 * Calendar popup exactly per Figma (ADS Components - RTL → Calendar /
 * Datetime Picker): dark day numbers, blue-text selected day, muted
 * weekday labels, chevron header navigation. Single-date only.
 */
const FigmaCalendar: React.FC<FigmaCalendarProps> = ({
  calendar,
  locale,
  direction,
  monthLabel = "name",
  value,
  initialDate,
  viewDate,
  minDate,
  maxDate,
  labels,
  onSelectDate,
  className,
  id,
  "aria-label": ariaLabel,
}) => {
  const resolvedLabels = resolveDatePickerLabels(locale, labels);
  const initial = (): ComponentDate => {
    if (value) return toCalendarDate(value, calendar);
    if (initialDate) return toCalendarDate(initialDate, calendar);
    return todayIn(calendar);
  };

  const first = initial();
  const [view, setView] = useState<CalendarView>("days");
  const [viewYear, setViewYear] = useState<number>(first.year);
  const [viewMonth, setViewMonth] = useState<number>(first.month);
  const yearGridRef = useRef<HTMLDivElement>(null);

  const prevViewDateRef = useRef<Date | null | undefined>(viewDate);
  useEffect(() => {
    if (prevViewDateRef.current === viewDate) return;
    prevViewDateRef.current = viewDate;
    if (!viewDate) return;
    const target = toCalendarDate(viewDate, calendar);
    setViewYear(target.year);
    setViewMonth(target.month);
  }, [viewDate, calendar]);

  const actualDirection = direction || getDirection(locale);
  const minT = minDate ? startOfDay(minDate) : null;
  const maxT = maxDate ? startOfDay(maxDate) : null;
  const weekdayLabels = getWeekDayLabels(locale).short;

  const isToday = (date: Date) => isSameDay(date, new Date());
  const isDisabled = (date: Date) => (minT && date < minT) || (maxT && date > maxT);

  const changeMonth = (increment: number) => {
    let m = viewMonth + increment;
    let y = viewYear;
    if (m > 12) {
      m = 1;
      y += 1;
    } else if (m < 1) {
      m = 12;
      y -= 1;
    }
    if (y < 1) y = 1;
    setViewMonth(m);
    setViewYear(y);
  };

  const changeYear = (increment: number) => {
    setViewYear((y) => Math.max(1, y + increment));
  };

  useEffect(() => {
    const grid = yearGridRef.current;
    if (!grid || view !== "years") return undefined;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      changeYear(e.deltaY > 0 ? 12 : -12);
    };
    grid.addEventListener("wheel", onWheel, { passive: false });
    return () => grid.removeEventListener("wheel", onWheel);
  }, [view]);

  const handleDayClick = (date: Date) => {
    if (isDisabled(date)) return;
    onSelectDate?.(date);
  };

  const monthDisabled = (month: number): boolean => {
    const firstDay = fromCalendarDate(viewYear, month, 1, calendar);
    const lastDay = fromCalendarDate(
      viewYear,
      month,
      getDaysInMonth(viewYear, month, calendar),
      calendar,
    );
    return (minT !== null && lastDay < minT) || (maxT !== null && firstDay > maxT);
  };

  const yearDisabled = (year: number): boolean => {
    const firstDay = fromCalendarDate(year, 1, 1, calendar);
    const lastDay = fromCalendarDate(year, 12, 31, calendar);
    return (minT !== null && lastDay < minT) || (maxT !== null && firstDay > maxT);
  };

  const monthLabelText = getMonthLabel(calendar, locale, viewMonth, monthLabel);

  const dayClass = (date: Date, otherMonth = false): string => {
    const classes = ["dp2-day"];
    if (otherMonth) classes.push("dp2-day-otherMonth");
    if (value && isSameDay(date, value)) classes.push("dp2-day-selected");
    if (isToday(date)) classes.push("dp2-day-today");
    if (isDisabled(date)) classes.push("dp2-day-disabled");
    return classes.join(" ");
  };

  const renderDays = () => {
    const daysInMonth = getDaysInMonth(viewYear, viewMonth, calendar);
    const firstOfMonth = fromCalendarDate(viewYear, viewMonth, 1, calendar);
    const offset = getWeekdayIndex(firstOfMonth, locale);

    const prevYear = viewMonth === 1 ? viewYear - 1 : viewYear;
    const prevMonth = viewMonth === 1 ? 12 : viewMonth - 1;
    const daysInPrev = getDaysInMonth(prevYear, prevMonth, calendar);

    const cells: React.JSX.Element[] = [];

    for (let i = offset - 1; i >= 0; i -= 1) {
      const day = daysInPrev - i;
      const date = fromCalendarDate(prevYear, prevMonth, day, calendar);
      cells.push(
        <button
          type="button"
          key={`prev-${day}-${i}`}
          className={dayClass(date, true)}
          onClick={() => handleDayClick(date)}
        >
          {localizeDigits(day, locale)}
        </button>,
      );
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = fromCalendarDate(viewYear, viewMonth, day, calendar);
      cells.push(
        <button
          type="button"
          key={day}
          className={dayClass(date)}
          onClick={() => handleDayClick(date)}
          aria-current={isToday(date) ? "date" : undefined}
          aria-pressed={value && isSameDay(date, value) ? true : undefined}
        >
          {localizeDigits(day, locale)}
        </button>,
      );
    }

    const remaining = CELLS - cells.length;
    const nextYear = viewMonth === 12 ? viewYear + 1 : viewYear;
    const nextMonth = viewMonth === 12 ? 1 : viewMonth + 1;

    for (let day = 1; day <= remaining; day += 1) {
      const date = fromCalendarDate(nextYear, nextMonth, day, calendar);
      cells.push(
        <button
          type="button"
          key={`next-${day}`}
          className={dayClass(date, true)}
          onClick={() => handleDayClick(date)}
        >
          {localizeDigits(day, locale)}
        </button>,
      );
    }

    return cells;
  };

  const renderMonths = () => {
    const cells: React.JSX.Element[] = [];
    const selected = value ? toCalendarDate(value, calendar) : null;
    for (let m = 1; m <= 12; m += 1) {
      const isSelected = selected && selected.month === m && selected.year === viewYear;
      cells.push(
        <button
          type="button"
          key={m}
          className={`dp2-month ${viewMonth === m ? "dp2-month-viewing" : ""} ${
            isSelected ? "dp2-cell-selected" : ""
          } ${monthDisabled(m) ? "dp2-cell-disabled" : ""}`}
          disabled={monthDisabled(m)}
          onClick={() => {
            setViewMonth(m);
            setView("days");
          }}
        >
          {getMonthLabel(calendar, locale, m, monthLabel)}
        </button>,
      );
    }
    return cells;
  };

  const renderYears = () => {
    const cells: React.JSX.Element[] = [];
    const batchStart = Math.floor(viewYear / 12) * 12;
    const selected = value ? toCalendarDate(value, calendar) : null;
    for (let y = batchStart; y < batchStart + 12; y += 1) {
      const isSelected = selected && selected.year === y;
      cells.push(
        <button
          type="button"
          key={y}
          className={`dp2-year ${viewYear === y ? "dp2-year-viewing" : ""} ${
            isSelected ? "dp2-cell-selected" : ""
          } ${yearDisabled(y) ? "dp2-cell-disabled" : ""}`}
          disabled={yearDisabled(y)}
          onClick={() => {
            setViewYear(y);
            setView("months");
          }}
        >
          {localizeDigits(y, locale)}
        </button>,
      );
    }
    return cells;
  };

  const headerLabel =
    view === "days"
      ? `${monthLabelText} ${localizeDigits(viewYear, locale)}`
      : view === "months"
        ? localizeDigits(viewYear, locale)
        : `${localizeDigits(Math.floor(viewYear / 12) * 12, locale)} – ${localizeDigits(
            Math.floor(viewYear / 12) * 12 + 11,
            locale,
          )}`;

  const handleHeaderClick = () => {
    if (view === "days") setView("months");
    else if (view === "months") setView("years");
  };

  const Chevron = ({ next }: { next?: boolean }) => (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d={next ? "M6 12L10 8L6 4" : "M10 12L6 8L10 4"}
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );

  return (
    <div
      id={id}
      role={ariaLabel ? "dialog" : undefined}
      aria-label={ariaLabel}
      className={`dp2-calendar ${actualDirection === "rtl" ? "dp2-calendar-rtl" : ""} ${
        className ? className : ""
      }`}
      style={{ direction: actualDirection }}
    >
      <div className="dp2-header">
        <button
          type="button"
          className="dp2-navButton"
          aria-label={resolvedLabels.previous}
          onClick={() =>
            view === "days" ? changeMonth(-1) : view === "months" ? changeYear(-1) : changeYear(-12)
          }
        >
          <Chevron />
        </button>

        <button type="button" className="dp2-headerLabel" onClick={handleHeaderClick}>
          {headerLabel}
        </button>

        <button
          type="button"
          className="dp2-navButton"
          aria-label={resolvedLabels.next}
          onClick={() =>
            view === "days" ? changeMonth(1) : view === "months" ? changeYear(1) : changeYear(12)
          }
        >
          <Chevron next />
        </button>
      </div>

      {view === "days" && (
        <>
          <div className="dp2-weekdays" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => {
              const dow = (getFirstDayOfWeek(locale) + i) % 7;
              return (
                <div key={i} className="dp2-weekday">
                  {weekdayLabels[dow]}
                </div>
              );
            })}
          </div>
          <div className="dp2-days">{renderDays()}</div>
        </>
      )}

      {view === "months" && <div className="dp2-monthGrid">{renderMonths()}</div>}

      {view === "years" && (
        <div ref={yearGridRef} className="dp2-yearGrid">
          {renderYears()}
        </div>
      )}
    </div>
  );
};

export default FigmaCalendar;
