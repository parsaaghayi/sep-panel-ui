import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import DatePicker from "./DatePicker";
import RangePicker from "./RangePicker";
import {
  defaultDatePickerLabels,
  resolveDatePickerLabels,
} from "./types";

jest.mock("../../images/info.svg", () => "info-icon");
jest.mock("../../images/success.svg", () => "success-icon");
jest.mock("../../images/error.svg", () => "error-icon");

describe("DatePicker labels", () => {
  test("locale defaults keep the historical English nav labels for en", () => {
    expect(defaultDatePickerLabels.en).toEqual({
      previous: "previous",
      next: "next",
      clear: "Clear",
      loading: "Loading...",
      presets: "range presets",
      invalidDate: "Invalid date",
    });
    expect(resolveDatePickerLabels("en", { previous: "Back" }).previous).toBe("Back");
    expect(resolveDatePickerLabels("en", { previous: undefined }).previous).toBe("previous");
    expect(resolveDatePickerLabels("fa")).toEqual({
      previous: "قبلی",
      next: "بعدی",
      clear: "پاک کردن",
      loading: "در حال بارگذاری...",
      presets: "پیش‌تنظیم‌های بازه",
      invalidDate: "تاریخ واردشده معتبر نیست",
    });
  });

  test("announces Persian nav labels by default", () => {
    render(
      <DatePicker
        id="labels-fa"
        label="تاریخ"
        value={new Date(2024, 0, 15)}
        onChange={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("textbox"));
    expect(screen.getByRole("button", { name: "قبلی" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "بعدی" })).toBeInTheDocument();
  });

  test("announces the historical English nav labels for locale=en", () => {
    render(
      <DatePicker
        id="labels-en"
        label="Date"
        value={new Date(2024, 0, 15)}
        onChange={() => {}}
        locale="en"
        direction="ltr"
      />,
    );
    fireEvent.click(screen.getByRole("textbox"));
    expect(screen.getByRole("button", { name: "previous" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "next" })).toBeInTheDocument();
  });

  test("custom labels override the nav names", () => {
    render(
      <DatePicker
        id="labels-custom"
        label="Date"
        value={new Date(2024, 0, 15)}
        onChange={() => {}}
        locale="en"
        direction="ltr"
        labels={{ previous: "ماه قبل", next: "ماه بعد" }}
      />,
    );
    fireEvent.click(screen.getByRole("textbox"));
    expect(screen.getByRole("button", { name: "ماه قبل" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ماه بعد" })).toBeInTheDocument();
  });

  test("labels.loading is used while loading, and loadingText wins over it", () => {
    const { rerender } = render(
      <DatePicker
        id="labels-loading"
        label="Date"
        value={null}
        onChange={() => {}}
        locale="en"
        direction="ltr"
        loading
        labels={{ loading: "Fetching dates" }}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Fetching dates");

    rerender(
      <DatePicker
        id="labels-loading"
        label="Date"
        value={null}
        onChange={() => {}}
        locale="en"
        direction="ltr"
        loading
        loadingText="Explicit loading"
        labels={{ loading: "Fetching dates" }}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Explicit loading");
  });

  test("labels.presets names the RangePicker presets group", () => {
    render(
      <RangePicker
        id="labels-presets"
        label="بازه"
        value={null}
        onChange={() => {}}
        rangePresets={[{ label: "هفته اخیر", amount: 1, unit: "week" }]}
        labels={{ presets: "بازه‌های آماده" }}
      />,
    );
    fireEvent.click(screen.getByRole("textbox"));
    expect(screen.getByRole("group", { name: "بازه‌های آماده" })).toBeInTheDocument();
  });
});
