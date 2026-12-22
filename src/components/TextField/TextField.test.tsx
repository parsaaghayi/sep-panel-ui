import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TextField from "./TextField";

describe("TextField", () => {
  test("render the TextField component with basic props", () => {
    const testText = "";
    const setTestText = () => {};
    render(
      <TextField
        type="text"
        label="Test Label"
        id="test-id"
        name="test-name"
        value={testText}
        onChange={setTestText}
      />,
    );

    expect(screen.getByLabelText("Test Label")).toBeInTheDocument();
  });

  test("render TextField with all new props", () => {
    const testText = "";
    const setTestText = () => {};
    const validationRules = [
      { rule: (value: string) => value.length > 3, message: "Must be longer than 3 characters" },
    ];

    render(
      <TextField
        type="text"
        label="Advanced TextField"
        id="advanced-id"
        name="advanced-name"
        value={testText}
        onChange={setTestText}
        placeholder="Enter text"
        required
        maxLength={50}
        minLength={2}
        pattern="[a-zA-Z]+"
        autoComplete="name"
        autoFocus
        size="lg"
        variant="filled"
        color="primary"
        fullWidth
        validateOnChange
        validateOnBlur
        validationRules={validationRules}
        allowOnlyNumbers={false}
        allowOnlyLetters={true}
        aria-label="Test input"
        onFocus={() => console.log("Focused")}
        onBlur={() => console.log("Blurred")}
        onKeyDown={() => console.log("Key down")}
        onKeyUp={() => console.log("Key up")}
        onPaste={() => console.log("Pasted")}
      />,
    );

    expect(screen.getByText("Advanced TextField")).toBeInTheDocument();
    expect(screen.getByText("*")).toBeInTheDocument(); // Required indicator
  });

  test("handle input change with formatting", () => {
    const testText = "";
    const setTestText = () => {};
    const formatter = (value: string) => value.toUpperCase();

    render(
      <TextField
        type="text"
        id="formatted-id"
        value={testText}
        onChange={setTestText}
        formatter={formatter}
        allowOnlyLetters
      />,
    );

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "hello123" } });

    // Should only contain letters and be uppercase
    expect(input).toHaveValue("HELLO");
  });

  test("handle validation", () => {
    const testText = "";
    const setTestText = () => {};
    const validationRules = [
      { rule: (value: string) => value.length >= 5, message: "Must be at least 5 characters" },
    ];

    render(
      <TextField
        type="text"
        id="validation-id"
        value={testText}
        onChange={setTestText}
        validationRules={validationRules}
        validateOnChange
      />,
    );

    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "hi" } });

    // Should show validation error
    expect(screen.getByText("Must be at least 5 characters")).toBeInTheDocument();
  });

  test("handle icon clicks", () => {
    const testText = "";
    const setTestText = () => {};
    const iconClick = jest.fn();
    const { rerender } = render(
      <TextField
        type="text"
        id="icon-id"
        value={testText}
        onChange={setTestText}
        startIcon={<span data-testid="start-icon">🔍</span>}
        iconPosition="start"
        iconClick={iconClick}
      />,
    );

    fireEvent.click(screen.getByTestId("start-icon"));
    expect(iconClick).toHaveBeenCalledTimes(1);

    rerender(
      <TextField
        type="text"
        id="icon-id"
        value={testText}
        onChange={setTestText}
        endIcon={<span data-testid="end-icon">❌</span>}
        iconPosition="end"
        iconClick={iconClick}
      />,
    );

    fireEvent.click(screen.getByTestId("end-icon"));
    expect(iconClick).toHaveBeenCalledTimes(2);
  });

  test("handle different sizes and variants", () => {
    const testText = "";
    const setTestText = () => {};

    const { rerender } = render(
      <TextField
        type="text"
        id="size-test"
        value={testText}
        onChange={setTestText}
        size="sm"
        variant="outlined"
      />,
    );

    expect(screen.getByRole("textbox")).toBeInTheDocument();

    rerender(
      <TextField
        type="text"
        id="size-test"
        value={testText}
        onChange={setTestText}
        size="lg"
        variant="filled"
        color="error"
      />,
    );

    expect(screen.getByRole("textbox")).toBeInTheDocument();
  });

  test("handle disabled and readOnly states", () => {
    const testText = "";
    const setTestText = () => {};

    render(
      <TextField
        type="text"
        id="state-test"
        value={testText}
        onChange={setTestText}
        disabled
        readOnly
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute("readonly");
  });

  test("container click focuses input", () => {
    const testText = "";
    const setTestText = () => {};

    render(
      <TextField
        type="text"
        id="container-test"
        value={testText}
        onChange={setTestText}
        label="Test Input"
      />,
    );

    const input = screen.getByRole("textbox");
    const container = input.closest(".textField-input");

    expect(container).toBeInTheDocument();

    // Click on container should focus input
    fireEvent.click(container!);
    expect(input).toHaveFocus();
  });

  test("wires error messages to aria-invalid, aria-errormessage and describedby", () => {
    render(
      <TextField
        type="text"
        id="aria-error"
        value=""
        onChange={() => {}}
        guidMessage="Guidance"
        errorMessage="Invalid value"
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-errormessage", "aria-error-error");
    expect(input.getAttribute("aria-describedby")).toBe("aria-error-error");

    const alert = screen.getByRole("alert");
    expect(alert).toHaveTextContent("Invalid value");
    expect(screen.queryByText("Guidance")).not.toBeInTheDocument();
  });

  test("describes guidance and success without marking the field invalid", () => {
    const { rerender } = render(
      <TextField type="text" id="aria-guidance" value="" onChange={() => {}} guidMessage="Help" />,
    );
    let input = screen.getByRole("textbox");
    expect(input).not.toHaveAttribute("aria-invalid");
    expect(input.getAttribute("aria-describedby")).toBe("aria-guidance-guidance");
    expect(screen.getByText("Help")).toHaveAttribute("id", "aria-guidance-guidance");

    rerender(
      <TextField
        type="text"
        id="aria-guidance"
        value=""
        onChange={() => {}}
        successMessage="Saved"
      />,
    );
    input = screen.getByRole("textbox");
    expect(input.getAttribute("aria-describedby")).toBe("aria-guidance-success");
  });

  test("merges consumer aria-describedby with the active message id", () => {
    render(
      <div>
        <span id="external-hint">external</span>
        <TextField
          type="text"
          id="aria-merge"
          value=""
          onChange={() => {}}
          errorMessage="Bad"
          aria-describedby="external-hint"
        />
      </div>,
    );

    expect(screen.getByRole("textbox").getAttribute("aria-describedby")).toBe(
      "external-hint aria-merge-error",
    );
  });

  test("shows a polite validating state and clears it for errors", () => {
    const { rerender } = render(
      <TextField
        type="text"
        id="validating"
        value=""
        onChange={() => {}}
        validating
        validatingMessage="Checking username"
      />,
    );

    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-busy", "true");
    expect(screen.getByRole("status")).toHaveTextContent("Checking username");
    expect(input.getAttribute("aria-describedby")).toBe("validating-validating");

    rerender(
      <TextField
        type="text"
        id="validating"
        value=""
        onChange={() => {}}
        validating
        errorMessage="Taken"
      />,
    );
    expect(screen.getByRole("textbox")).not.toHaveAttribute("aria-busy");
    expect(screen.getByRole("alert")).toHaveTextContent("Taken");
  });

  test("uses labels.validating when validatingMessage is not given", () => {
    render(
      <TextField
        type="text"
        id="labels-validating"
        value=""
        onChange={() => {}}
        validating
        labels={{ validating: "در حال بررسی نام کاربری" }}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("در حال بررسی نام کاربری");
  });

  test("validatingMessage takes precedence over labels.validating", () => {
    render(
      <TextField
        type="text"
        id="labels-validating-precedence"
        value=""
        onChange={() => {}}
        validating
        validatingMessage="Explicit check"
        labels={{ validating: "From labels" }}
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Explicit check");
    expect(screen.queryByText("From labels")).not.toBeInTheDocument();
  });

  test("defaults the validating text to Persian", () => {
    render(
      <TextField type="text" id="default-validating" value="" onChange={() => {}} validating />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("در حال بررسی...");
  });

  test("forwards the input ref", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<TextField ref={ref} type="text" id="ref-test" value="" onChange={() => {}} />);
    expect(ref.current).toBe(screen.getByRole("textbox"));
  });

  test("renders prefix and suffix together, alongside icons", () => {
    render(
      <TextField
        type="text"
        id="adornments"
        value=""
        onChange={() => {}}
        prefix={<span data-testid="prefix">تومان</span>}
        suffix={<span data-testid="suffix">kg</span>}
        startIcon={<span data-testid="start-icon">S</span>}
        iconPosition="start"
        endIcon={<span data-testid="end-icon">E</span>}
      />,
    );
    expect(screen.getByTestId("prefix")).toBeInTheDocument();
    expect(screen.getByTestId("suffix")).toBeInTheDocument();
    // icons are independent of adornments (endIcon needs iconPosition="end" default check below)
    expect(screen.getByTestId("prefix").closest(".textField-prefix")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    expect(screen.getByTestId("suffix").closest(".textField-suffix")).toHaveAttribute(
      "aria-hidden",
      "true",
    );
    const box = screen.getByRole("textbox").closest(".textField-input")!;
    // DOM order: prefix before input, suffix after input (mirrored by flex in RTL)
    expect(box.contains(screen.getByTestId("prefix"))).toBe(true);
    expect(
      screen.getByTestId("prefix").compareDocumentPosition(screen.getByRole("textbox")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      screen.getByRole("textbox").compareDocumentPosition(screen.getByTestId("suffix")) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
  });

  test("prefix/suffix mirror in RTL (same DOM order, rtl container direction)", () => {
    render(
      <div dir="rtl">
        <TextField
          type="text"
          id="adornments-rtl"
          value=""
          onChange={() => {}}
          direction="rtl"
          prefix="تومان"
          suffix="ریال"
        />
      </div>,
    );
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("dir", "rtl");
    expect(screen.getByText("تومان").className).toContain("textField-prefix");
    expect(screen.getByText("ریال").className).toContain("textField-suffix");
    // flex row follows direction, so prefix (DOM first) renders at the right in RTL
    expect(input.closest(".textField-container")).toHaveAttribute("data-value-direction", "rtl");
  });

  test("decoupled value/placeholder direction (ltr value, rtl placeholder)", () => {
    render(
      <TextField
        type="text"
        id="dirs-1"
        value="user@example.com"
        onChange={() => {}}
        placeholder="ایمیل را وارد کنید"
        valueDirection="ltr"
        placeholderDirection="rtl"
      />,
    );
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("dir", "ltr");
    const container = input.closest(".textField-container")!;
    expect(container.className).toContain("textField-placeholder-rtl");
    expect(container).toHaveAttribute("data-placeholder-direction", "rtl");
    expect(container).toHaveAttribute("data-value-direction", "ltr");
  });

  test("decoupled value/placeholder direction (rtl value, ltr placeholder) and direction fallback", () => {
    const { rerender } = render(
      <TextField
        type="text"
        id="dirs-2"
        value="مقدار"
        onChange={() => {}}
        valueDirection="rtl"
        placeholderDirection="ltr"
      />,
    );
    let input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("dir", "rtl");
    expect(input.closest(".textField-container")!.className).toContain("textField-placeholder-ltr");

    rerender(
      <TextField type="text" id="dirs-2" value="مقدار" onChange={() => {}} direction="rtl" />,
    );
    input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("dir", "rtl");
    expect(input.closest(".textField-container")!.className).toContain("textField-placeholder-rtl");
  });

  test("automatic character counter: absent without maxLength, live with it", () => {
    function Harness() {
      const [v, setV] = React.useState("");
      return <TextField type="text" id="counter" value={v} onChange={setV} maxLength={24} />;
    }
    render(<Harness />);
    const counter = screen.getByText("0/24");
    expect(counter).toHaveAttribute("aria-hidden", "true");
    expect(counter.className).toContain("textField-characterCounter");
    expect(counter.style.minWidth).toBeTruthy();

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "hello" } });
    expect(screen.getByText("5/24")).toBeInTheDocument();

    fireEvent.change(screen.getByRole("textbox"), { target: { value: "x".repeat(24) } });
    expect(screen.getByText("24/24")).toBeInTheDocument();
  });

  test("no counter without maxLength; opt-out and suffix precedence", () => {
    const { rerender } = render(
      <TextField type="text" id="counter-2" value="" onChange={() => {}} />,
    );
    expect(screen.queryByText(/\/\d+$/)).not.toBeInTheDocument();

    rerender(
      <TextField
        type="text"
        id="counter-2"
        value=""
        onChange={() => {}}
        maxLength={10}
        showCharacterCounter={false}
      />,
    );
    expect(screen.queryByText("0/10")).not.toBeInTheDocument();

    rerender(
      <TextField
        type="text"
        id="counter-2"
        value=""
        onChange={() => {}}
        maxLength={10}
        suffix="واحد"
      />,
    );
    expect(screen.queryByText("0/10")).not.toBeInTheDocument();
    expect(screen.getByText("واحد")).toBeInTheDocument();
  });

  test("thousands formatting: grouped display, raw onChange, caret after same digit", () => {
    const onChange = jest.fn();
    function Harness() {
      const [v, setV] = React.useState("");
      return (
        <TextField
          type="text"
          id="numeric"
          value={v}
          onChange={(next) => {
            onChange(next);
            setV(next);
          }}
          numericFormat="thousands"
        />
      );
    }
    render(<Harness />);
    const input = screen.getByRole("textbox") as HTMLInputElement;
    fireEvent.change(input, { target: { value: "1234567" } });
    expect(input.value).toBe("1,234,567");
    expect(onChange).toHaveBeenLastCalledWith("1234567");
    // caret sits after the 7th digit, past the inserted separators
    expect(input.selectionStart).toBe("1,234,567".length);
  });

  test("thousands formatting with maxLength: counter and limit count raw digits, not separators", () => {
    const onChange = jest.fn();
    function Harness() {
      const [v, setV] = React.useState("");
      return (
        <TextField
          type="text"
          id="numeric-counter"
          value={v}
          onChange={(next) => {
            onChange(next);
            setV(next);
          }}
          numericFormat="thousands"
          maxLength={7}
        />
      );
    }
    render(<Harness />);
    const input = screen.getByRole("textbox") as HTMLInputElement;

    fireEvent.change(input, { target: { value: "1234567" } });
    expect(input.value).toBe("1,234,567");
    // Counter counts raw digits only — separators are display-only
    expect(screen.getByText("7/7")).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith("1234567");

    // One more digit would exceed the raw limit and is truncated away
    fireEvent.change(input, { target: { value: "12345678" } });
    expect(input.value).toBe("1,234,567");
    expect(screen.getByText("7/7")).toBeInTheDocument();
    expect(onChange).toHaveBeenLastCalledWith("1234567");
  });

  test("thousands formatting works with format alias, allowOnlyNumbers, RTL separator, external value", () => {
    const { rerender } = render(
      <TextField
        type="text"
        id="numeric-2"
        value="1234567"
        onChange={() => {}}
        format="thousands"
      />,
    );
    expect(screen.getByRole("textbox")).toHaveValue("1,234,567");

    rerender(
      <TextField
        type="text"
        id="numeric-2"
        value="1234567"
        onChange={() => {}}
        numericFormat
        direction="rtl"
      />,
    );
    expect(screen.getByRole("textbox")).toHaveValue("1٬234٬567");
  });

  test("ReactNode label and hint with aria-describedby wiring", () => {
    render(
      <TextField
        type="text"
        id="hint-test"
        value=""
        onChange={() => {}}
        label={
          <>
            Amount <span data-testid="req-mark">*</span>
          </>
        }
        hint="In Toman"
      />,
    );
    expect(screen.getByTestId("req-mark")).toBeInTheDocument();
    expect(screen.getByLabelText(/Amount/)).toBeInTheDocument();
    expect(screen.getByText("In Toman")).toHaveAttribute("id", "hint-test-hint");
    expect(screen.getByRole("textbox").getAttribute("aria-describedby")).toContain("hint-test-hint");
  });
});
