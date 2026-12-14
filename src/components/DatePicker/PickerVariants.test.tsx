import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { axe } from "jest-axe";
import DayPicker from "./DayPicker";
import MonthPicker from "./MonthPicker";
import YearPicker from "./YearPicker";

describe("picker variants", () => {
  test("DayPicker renders inline days and emits the selected date", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <DayPicker
        id="day-picker"
        label="Day"
        value={new Date(2024, 0, 15)}
        onChange={onChange}
        calendar="gregorian"
        locale="en"
        direction="ltr"
      />,
    );

    expect(screen.getByText("Day")).toBeInTheDocument();
    const selectedDay = container.querySelector(".datePicker-calendar-day-selected");
    expect(selectedDay).not.toBeNull();
    fireEvent.click(selectedDay as Element);

    expect(onChange).toHaveBeenCalledTimes(1);
    const emitted = onChange.mock.calls[0][0] as Date;
    expect(emitted.getFullYear()).toBe(2024);
    expect(emitted.getMonth()).toBe(0);
    expect(emitted.getDate()).toBe(15);
    expect(await axe(container)).toHaveNoViolations();
  });

  test("MonthPicker opens at month view and emits the selected month", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <MonthPicker
        id="month-picker"
        label="Month"
        value={new Date(2024, 0, 15)}
        onChange={onChange}
        calendar="gregorian"
        locale="en"
        direction="ltr"
        output="string"
        outputFormat="YYYY/MM"
        outputLocale="en"
      />,
    );

    fireEvent.click(screen.getByRole("textbox"));
    const selectedMonth = container.querySelector(".calendarPicker-month.calendarPicker-cell-selected");
    expect(selectedMonth).not.toBeNull();
    fireEvent.click(selectedMonth as Element);

    expect(onChange).toHaveBeenCalledWith("2024/01");
    expect(await axe(container)).toHaveNoViolations();
  });

  test("YearPicker opens at year view and emits the selected year", async () => {
    const onChange = jest.fn();
    const { container } = render(
      <YearPicker
        id="year-picker"
        label="Year"
        value={new Date(2024, 0, 15)}
        onChange={onChange}
        calendar="gregorian"
        locale="en"
        direction="ltr"
        output="string"
      />,
    );

    fireEvent.click(screen.getByRole("textbox"));
    const selectedYear = container.querySelector(".calendarPicker-year.calendarPicker-cell-selected");
    expect(selectedYear).not.toBeNull();
    fireEvent.click(selectedYear as Element);

    expect(onChange).toHaveBeenCalledWith("2024");
    expect(await axe(container)).toHaveNoViolations();
  });
});
