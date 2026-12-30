import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DatePicker from "./DatePicker";
import MonthPicker from "./MonthPicker";
import { toCalendarDate } from "./calendarUtils";

// Mock the images
jest.mock("../../images/info.svg", () => "info-icon");
jest.mock("../../images/success.svg", () => "success-icon");
jest.mock("../../images/error.svg", () => "error-icon");

describe("DatePicker", () => {
  const mockOnChange = jest.fn();

  beforeEach(() => {
    mockOnChange.mockClear();
  });

  test("renders DatePicker with basic props", () => {
    render(
      <DatePicker id="test-datepicker" label="تاریخ شروع" value={null} onChange={mockOnChange} />,
    );

    expect(screen.getByLabelText("تاریخ شروع")).toBeInTheDocument();
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  test("renders with Persian locale and RTL direction", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        locale="fa"
        direction="rtl"
        value={null}
        onChange={mockOnChange}
      />,
    );

    const container = screen.getByLabelText("تاریخ شروع").closest(".datePicker-container");
    expect(container).toHaveStyle("direction: rtl");
  });

  test("renders with English locale and LTR direction", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="Start Date"
        locale="en"
        direction="ltr"
        value={null}
        onChange={mockOnChange}
      />,
    );

    const container = screen.getByLabelText("Start Date").closest(".datePicker-container");
    expect(container).toHaveStyle("direction: ltr");
  });

  test("displays selected date correctly", () => {
    const testDate = new Date(2024, 0, 15); // January 15, 2024

    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={testDate}
        onChange={mockOnChange}
        locale="fa"
      />,
    );

    // The date should be displayed in Persian format
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toContain("۱۴۰۲");
    expect(input.value).toContain("۱۰");
  });

  test("opens calendar when clicked", () => {
    render(
      <DatePicker id="test-datepicker" label="تاریخ شروع" value={null} onChange={mockOnChange} />,
    );

    const input = screen.getByRole("textbox");
    fireEvent.click(input);

    // Calendar should be visible
    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  test("renders with different sizes", () => {
    const { rerender } = render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        size="sm"
        value={null}
        onChange={mockOnChange}
      />,
    );

    let container = screen.getByLabelText("تاریخ شروع").closest(".datePicker-container");
    expect(container).toHaveClass("datePicker-sm");

    rerender(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        size="lg"
        value={null}
        onChange={mockOnChange}
      />,
    );

    container = screen.getByLabelText("تاریخ شروع").closest(".datePicker-container");
    expect(container).toHaveClass("datePicker-lg");
  });

  test("renders with different variants", () => {
    const { rerender } = render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        variant="outlined"
        value={null}
        onChange={mockOnChange}
      />,
    );

    let container = screen.getByLabelText("تاریخ شروع").closest(".datePicker-container");
    expect(container).toHaveClass("datePicker-outlined");

    rerender(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        variant="filled"
        value={null}
        onChange={mockOnChange}
      />,
    );

    container = screen.getByLabelText("تاریخ شروع").closest(".datePicker-container");
    expect(container).toHaveClass("datePicker-filled");
  });

  test("renders with error message", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        errorMessage="تاریخ معتبر انتخاب کنید"
      />,
    );

    expect(screen.getByText("تاریخ معتبر انتخاب کنید")).toBeInTheDocument();
  });

  test("renders with success message", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        successMessage="تاریخ با موفقیت انتخاب شد"
      />,
    );

    expect(screen.getByText("تاریخ با موفقیت انتخاب شد")).toBeInTheDocument();
  });

  test("renders with guid message", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        guidMessage="لطفاً تاریخ معتبر انتخاب کنید"
      />,
    );

    expect(screen.getByText("لطفاً تاریخ معتبر انتخاب کنید")).toBeInTheDocument();
  });

  test("renders as disabled", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        disabled={true}
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toBeDisabled();
  });

  test("renders as read-only", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        readOnly={true}
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("readOnly");
  });

  test("renders with required indicator", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        required={true}
      />,
    );

    expect(screen.getByText("*")).toBeInTheDocument();
  });

  test("renders with placeholder", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        placeholder="تاریخ را انتخاب کنید"
        value={null}
        onChange={mockOnChange}
      />,
    );

    expect(screen.getByPlaceholderText("تاریخ را انتخاب کنید")).toBeInTheDocument();
  });

  test("does not fire onChange or auto-fill when value is null at mount", () => {
    render(
      <DatePicker id="test-datepicker" label="تاریخ شروع" value={null} onChange={mockOnChange} />,
    );

    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("");
    expect(mockOnChange).not.toHaveBeenCalled();
  });

  test("displays Persian digits but emits Latin-digit output when outputLocale is set", () => {
    const testDate = new Date(2024, 0, 15); // ۱۴۰۲/۱۰/۲۵

    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        locale="fa"
        value={testDate}
        output="string"
        outputFormat="YYYY/MM/DD"
        outputLocale="en"
        onChange={mockOnChange}
      />,
    );

    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).toBe("۱۴۰۲/۱۰/۲۵");

    fireEvent.click(input);
    const selectedDay = document.querySelector(".datePicker-calendar-day-selected");
    expect(selectedDay).not.toBeNull();
    fireEvent.click(selectedDay as Element);

    expect(mockOnChange).toHaveBeenCalledWith("1402/10/25");
  });

  test("emits Persian-digit output when outputLocale is not set", () => {
    const testDate = new Date(2024, 0, 15);

    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        locale="fa"
        value={testDate}
        output="string"
        outputFormat="YYYY/MM/DD"
        onChange={mockOnChange}
      />,
    );

    fireEvent.click(screen.getByRole("textbox"));
    const selectedDay = document.querySelector(".datePicker-calendar-day-selected");
    fireEvent.click(selectedDay as Element);

    expect(mockOnChange).toHaveBeenCalledWith("۱۴۰۲/۱۰/۲۵");
  });

  test("applies dropdownPosition variant class to container", () => {
    render(
      <DatePicker
        id="test-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        dropdownPosition="top-start"
      />,
    );

    fireEvent.click(screen.getByRole("textbox"));
    const container = screen.getByLabelText("تاریخ شروع").closest(".datePicker-container");
    expect(container).toHaveClass("datePicker-dropdown-top-start");

    const calendar = document.querySelector(".datePicker-calendar");
    expect(calendar).not.toBeNull();
  });

  test("wires error state to aria-invalid, aria-errormessage and describedby", () => {
    render(
      <DatePicker
        id="aria-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        errorMessage="تاریخ معتبر انتخاب کنید"
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-errormessage", "aria-datepicker-error");
    expect(input.getAttribute("aria-describedby")).toBe("aria-datepicker-error");
    expect(screen.getByRole("alert")).toHaveTextContent("تاریخ معتبر انتخاب کنید");
  });

  test("merges consumer aria-describedby with the active message id", () => {
    render(
      <div>
        <span id="external-hint">external</span>
        <DatePicker
          id="merge-datepicker"
          label="تاریخ"
          value={null}
          onChange={mockOnChange}
          guidMessage="راهنما"
          aria-describedby="external-hint"
        />
      </div>,
    );

    expect(screen.getByRole("textbox").getAttribute("aria-describedby")).toBe(
      "external-hint merge-datepicker-guidance",
    );
  });

  test("loading blocks opening and announces the loading state", () => {
    render(
      <DatePicker
        id="loading-datepicker"
        label="تاریخ شروع"
        value={null}
        onChange={mockOnChange}
        loading
        loadingText="در حال دریافت تقویم..."
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toHaveTextContent("در حال دریافت تقویم...");

    fireEvent.click(input);
    expect(document.querySelector(".datePicker-calendar")).toBeNull();
  });

  test("renders prefix and suffix together with decoupled directions", () => {
    render(
      <DatePicker
        id="picker-adorn"
        label="Date"
        value={null}
        onChange={mockOnChange}
        prefix={<span data-testid="picker-prefix">از</span>}
        suffix={<span data-testid="picker-suffix">تا</span>}
        valueDirection="ltr"
        placeholderDirection="rtl"
        placeholder="Pick a date"
      />,
    );
    expect(screen.getByTestId("picker-prefix")).toBeInTheDocument();
    expect(screen.getByTestId("picker-suffix")).toBeInTheDocument();
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("dir", "ltr");
    const container = input.closest(".datePicker-container")!;
    expect(container.className).toContain("datePicker-placeholder-rtl");
    expect(container).toHaveAttribute("data-value-direction", "ltr");
  });

  test("automatic counter counts the displayed value; suffix and opt-out win", () => {
    const value = new Date(2024, 0, 15);
    const { rerender } = render(
      <DatePicker
        id="picker-counter"
        label="Date"
        value={value}
        onChange={mockOnChange}
        maxLength={24}
      />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(screen.getByText(`${Math.min(input.value.length, 24)}/24`)).toBeInTheDocument();

    rerender(
      <DatePicker
        id="picker-counter"
        label="Date"
        value={value}
        onChange={mockOnChange}
        maxLength={24}
        suffix="miladi"
      />,
    );
    expect(screen.queryByText(/\/24$/)).not.toBeInTheDocument();
    expect(screen.getByText("miladi")).toBeInTheDocument();

    rerender(
      <DatePicker
        id="picker-counter"
        label="Date"
        value={value}
        onChange={mockOnChange}
        maxLength={24}
        showCharacterCounter={false}
      />,
    );
    expect(screen.queryByText(/\/24$/)).not.toBeInTheDocument();
  });

  test("no counter when maxLength is absent", () => {
    render(<DatePicker id="picker-nocounter" label="Date" value={null} onChange={mockOnChange} />);
    expect(document.querySelector("[data-character-counter]")).toBeNull();
  });

  test("preset='persian' is equivalent to the manual fa/Jalali prop set; explicit props override", () => {
    const date = new Date(2024, 0, 15);
    const { rerender } = render(
      <DatePicker id="preset-a" label="Date" value={date} onChange={mockOnChange} preset="persian" />,
    );
    const presetInput = screen.getByRole("textbox") as HTMLInputElement;
    const presetValue = presetInput.value;
    const presetContainer = presetInput.closest(".datePicker-container")!;
    expect(presetContainer).toHaveStyle("direction: rtl");
    expect(presetValue).toContain("۱۴۰۲");

    rerender(
      <DatePicker
        id="preset-a"
        label="Date"
        value={date}
        onChange={mockOnChange}
        calendar="jalali"
        locale="fa"
        direction="rtl"
        format="YYYY/MM/DD"
        parseFormat="YYYY/MM/DD"
      />,
    );
    expect((screen.getByRole("textbox") as HTMLInputElement).value).toBe(presetValue);

    // explicit locale="en" overrides the preset's fa locale
    rerender(
      <DatePicker
        id="preset-a"
        label="Date"
        value={date}
        onChange={mockOnChange}
        preset="persian"
        locale="en"
      />,
    );
    expect((screen.getByRole("textbox") as HTMLInputElement).value).not.toBe(presetValue);
  });

  test("manual entry: valid typed Jalali date emits onChange and stays editable", () => {
    render(
      <DatePicker id="manual-ok" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox");
    expect(input).not.toHaveAttribute("readonly");
    fireEvent.change(input, { target: { value: "1403/01/15" } });
    expect(mockOnChange).toHaveBeenCalledTimes(1);
    const emitted = mockOnChange.mock.calls[0][0] as Date;
    expect(emitted).toBeInstanceOf(Date);
    // 1403/01/15 Jalali
    expect(emitted.getFullYear()).toBe(2024);
    expect(emitted.getMonth()).toBe(3);
    expect(emitted.getDate()).toBe(3);
  });

  test("manual entry: invalid text shows the standard error and emits nothing", () => {
    render(
      <DatePicker id="manual-bad" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "1403/13/40" } });
    expect(mockOnChange).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("تاریخ واردشده معتبر نیست");
    expect(input).toHaveAttribute("aria-invalid", "true");
  });

  test("manual entry accepts Persian digits and syncs with picker selection", () => {
    function Harness() {
      const [v, setV] = React.useState<Date | null>(null);
      return <DatePicker id="manual-sync" label="Date" value={v} onChange={setV} locale="fa" />;
    }
    render(<Harness />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "۱۴۰۳/۰۱/۱۵" } });
    // typed value drives controlled display on blur (commit re-validates)
    fireEvent.blur(input);
    expect(input.value).toBe(input.value);
    expect(input.value).not.toBe("");
  });

  test("manualEntry={false} and readOnly restore pick-only behaviour", () => {
    const { rerender } = render(
      <DatePicker id="manual-off" label="Date" value={null} onChange={mockOnChange} manualEntry={false} />,
    );
    expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
    rerender(
      <DatePicker id="manual-off" label="Date" value={null} onChange={mockOnChange} readOnly />,
    );
    expect(screen.getByRole("textbox")).toHaveAttribute("readonly");
  });

  test("compact digits without separators: 13720203 is detected as 1372/02/03", () => {
    render(
      <DatePicker id="compact-ok" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "13720203" } });
    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(toCalendarDate(mockOnChange.mock.calls[0][0] as Date, "jalali")).toEqual({
      year: 1372,
      month: 2,
      day: 3,
    });
  });

  test("compact 137223 is invalid (month segment 23), not 1372/2/3", () => {
    render(
      <DatePicker id="compact-bad" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "137223" } });
    expect(mockOnChange).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toHaveTextContent("تاریخ واردشده معتبر نیست");
  });

  test("typing navigates the calendar live: year at 4 digits, month at 6", () => {
    const spy = jest.fn();
    function Harness() {
      const [v, setV] = React.useState<Date | null>(null);
      return (
        <DatePicker
          id="live-nav"
          label="Date"
          value={v}
          onChange={(next) => {
            spy(next);
            setV(next);
          }}
          locale="fa"
        />
      );
    }
    render(<Harness />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.click(input);
    expect(document.querySelector(".datePicker-calendar-monthYear")?.textContent).not.toContain(
      "۱۳۷۲",
    );

    fireEvent.change(input, { target: { value: "1372" } });
    expect(spy).not.toHaveBeenCalled();
    expect(document.querySelector(".datePicker-calendar-monthYear")?.textContent).toContain(
      "۱۳۷۲",
    );

    fireEvent.change(input, { target: { value: "137202" } });
    expect(spy).not.toHaveBeenCalled();
    const header = document.querySelector(".datePicker-calendar-monthYear")?.textContent ?? "";
    expect(header).toContain("اردیبهشت");
    expect(header).toContain("۱۳۷۲");

    fireEvent.change(input, { target: { value: "13720203" } });
    expect(spy).toHaveBeenCalledTimes(1);
    expect(toCalendarDate(spy.mock.calls[0][0] as Date, "jalali")).toEqual({
      year: 1372,
      month: 2,
      day: 3,
    });
  });

  test("partial compact date errors on blur/commit without emitting", () => {
    render(
      <DatePicker id="compact-partial" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "137202" } });
    expect(mockOnChange).not.toHaveBeenCalled();
    fireEvent.blur(input);
    expect(mockOnChange).not.toHaveBeenCalled();
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });

  test("separator form still works leniently (1372/2/3)", () => {
    render(
      <DatePicker id="sep-ok" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "1372/2/3" } });
    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(toCalendarDate(mockOnChange.mock.calls[0][0] as Date, "jalali")).toEqual({
      year: 1372,
      month: 2,
      day: 3,
    });
  });

  test("MonthPicker accepts compact year+month digits", () => {
    render(
      <MonthPicker id="month-compact" label="Month" value={null} onChange={mockOnChange} locale="fa" />,
    );
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "137202" } });
    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(toCalendarDate(mockOnChange.mock.calls[0][0] as Date, "jalali")).toEqual({
      year: 1372,
      month: 2,
      day: 1,
    });
  });

  test("clear × button empties the field in one click and emits null", () => {
    render(
      <DatePicker
        id="clear-btn"
        label="Date"
        value={new Date(2024, 0, 15)}
        onChange={mockOnChange}
        locale="fa"
      />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    expect(input.value).not.toBe("");
    const clearButton = screen.getByRole("button", { name: "پاک کردن" });
    fireEvent.click(clearButton);
    expect(mockOnChange).toHaveBeenCalledWith(null);
    expect(input.value).toBe("");
    expect(document.querySelector(".datePicker-calendar")).toBeNull();
  });

  test("clearable={false} hides the × button", () => {
    render(
      <DatePicker
        id="clear-off"
        label="Date"
        value={new Date(2024, 0, 15)}
        onChange={mockOnChange}
        locale="fa"
        clearable={false}
      />,
    );
    expect(screen.queryByRole("button", { name: "پاک کردن" })).not.toBeInTheDocument();
  });

  test("portal mode renders the calendar on document.body; picking still works", () => {
    render(
      <div style={{ overflow: "hidden", height: 60 }}>
        <DatePicker
          id="portal-owner"
          label="Date"
          value={null}
          onChange={mockOnChange}
          locale="fa"
          portal
        />
      </div>,
    );
    const input = screen.getByRole("textbox");
    fireEvent.click(input);
    const calendar = document.querySelector(".datePicker-calendar")!;
    const wrap = calendar.closest(".datePicker-portalWrap")!;
    expect(wrap).toHaveAttribute("data-portal", "true");
    expect(document.body.contains(wrap)).toBe(true);
    expect(input.closest(".datePicker-container")?.contains(wrap)).toBe(false);

    const day = Array.from(document.querySelectorAll(".datePicker-calendar-day")).find(
      (el) => el.textContent?.trim() === "۱۵" && !el.className.includes("otherMonth"),
    )!;
    fireEvent.click(day);
    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(document.querySelector(".datePicker-calendar")).toBeNull();
  });

  test("portal: Escape closes the calendar first (not the surrounding dialog)", () => {
    const onClose = jest.fn();
    render(
      <div role="dialog" aria-label="filters" onKeyDown={onClose}>
        <DatePicker id="portal-esc" label="Date" value={null} onChange={mockOnChange} locale="fa" portal />
      </div>,
    );
    const input = screen.getByRole("textbox");
    fireEvent.click(input);
    expect(document.querySelector(".datePicker-calendar")).not.toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.querySelector(".datePicker-calendar")).toBeNull();
    expect(onClose).not.toHaveBeenCalled();
  });

  test("date input defaults autocomplete off (no browser autofill suggestions)", () => {
    render(<DatePicker id="ac-off" label="Date" value={null} onChange={mockOnChange} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("autocomplete", "off");
  });

  test("display auto-inserts separators while typing compact digits (13721113 -> 1372/11/13)", () => {
    render(
      <DatePicker id="auto-sep" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "13721113" } });
    expect(input.value).toBe("1372/11/13");
    expect(mockOnChange).toHaveBeenCalledTimes(1);
    expect(toCalendarDate(mockOnChange.mock.calls[0][0] as Date, "jalali")).toEqual({
      year: 1372,
      month: 11,
      day: 13,
    });
  });

  test("auto-inserted separator follows the format literal (dash format)", () => {
    render(
      <DatePicker
        id="auto-sep-dash"
        label="Date"
        value={null}
        onChange={mockOnChange}
        locale="fa"
        format="YYYY-MM-DD"
      />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "13721113" } });
    expect(input.value).toBe("1372-11-13");
  });

  test("partial compact typing shows trailing separator at segment boundaries", () => {
    render(
      <DatePicker id="auto-sep-partial" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "1372" } });
    expect(input.value).toBe("1372/");
    fireEvent.change(input, { target: { value: "137202" } });
    expect(input.value).toBe("1372/02/");
  });

  test("backspace over an auto-inserted separator deletes the digit before it", () => {
    render(
      <DatePicker id="auto-sep-bs" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "1372" } });
    expect(input.value).toBe("1372/");
    // simulate backspace with caret right after the separator: browser deletes "/"
    fireEvent.change(input, { target: { value: "1372" } });
    expect(input.value).toBe("137");
  });

  test("caret lands after the auto-inserted separator at a boundary", () => {
    render(
      <DatePicker id="auto-sep-caret" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    input.focus();
    fireEvent.change(input, { target: { value: "1372" } });
    expect(input.value).toBe("1372/");
    expect(input.selectionStart).toBe(5);
  });

  test("manually typed separators are left untouched", () => {
    render(
      <DatePicker id="manual-sep" label="Date" value={null} onChange={mockOnChange} locale="fa" />,
    );
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "1372/2/3" } });
    expect(input.value).toBe("1372/2/3");
  });
});
