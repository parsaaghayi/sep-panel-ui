import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Textarea from "./Textarea";

function Harness(props: Partial<React.ComponentProps<typeof Textarea>>) {
  const [value, setValue] = React.useState("");
  return (
    <Textarea id="ta-test" label="Notes" value={value} onChange={setValue} placeholder="Write…" {...props} />
  );
}

describe("Textarea", () => {
  test("renders label, hint, and wires aria-describedby", () => {
    render(<Harness hint="Keep it short" />);
    expect(screen.getByLabelText(/Notes/)).toBeInTheDocument();
    expect(screen.getByText("Keep it short")).toHaveAttribute("id", "ta-test-hint");
    expect(screen.getByRole("textbox").getAttribute("aria-describedby")).toContain("ta-test-hint");
  });

  test("accepts a ReactNode label", () => {
    render(
      <Textarea
        id="ta-node"
        label={
          <>
            Amount <span data-testid="req">*</span>
          </>
        }
        value=""
        onChange={() => {}}
      />,
    );
    expect(screen.getByTestId("req")).toBeInTheDocument();
    expect(screen.getByLabelText(/Amount/)).toBeInTheDocument();
  });

  test("shows error message with aria-invalid and errormessage", () => {
    render(<Harness errorMessage="Too short" />);
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-errormessage", "ta-test-error");
    expect(screen.getByRole("alert")).toHaveTextContent("Too short");
  });

  test("prefix and suffix render together; decoupled directions", () => {
    render(
      <Harness
        prefix={<span data-testid="ta-prefix">USD</span>}
        suffix={<span data-testid="ta-suffix">kg</span>}
        valueDirection="ltr"
        placeholderDirection="rtl"
      />,
    );
    expect(screen.getByTestId("ta-prefix")).toBeInTheDocument();
    expect(screen.getByTestId("ta-suffix")).toBeInTheDocument();
    const input = screen.getByRole("textbox");
    expect(input).toHaveAttribute("dir", "ltr");
    expect(input.closest(".textarea-container")!.className).toContain("textarea-placeholder-rtl");
  });

  test("automatic counter: live, absent without maxLength, opt-out, suffix precedence", () => {
    const { rerender } = render(<Harness />);
    expect(document.querySelector("[data-character-counter]")).toBeNull();

    rerender(<Harness maxLength={24} />);
    expect(screen.getByText("0/24")).toBeInTheDocument();
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "hello" } });
    expect(screen.getByText("5/24")).toBeInTheDocument();

    rerender(<Harness maxLength={24} showCharacterCounter={false} />);
    expect(screen.queryByText(/\/24$/)).not.toBeInTheDocument();

    rerender(<Harness maxLength={24} suffix="unit" />);
    expect(screen.queryByText(/\/24$/)).not.toBeInTheDocument();
    expect(screen.getByText("unit")).toBeInTheDocument();
  });

  test("rows, disabled/readOnly, autosize", () => {
    const { rerender } = render(<Harness rows={7} />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "7");

    rerender(<Harness disabled readOnly />);
    const input = screen.getByRole("textbox");
    expect(input).toBeDisabled();
    expect(input).toHaveAttribute("readonly");

    rerender(<Harness autosize />);
    expect(screen.getByRole("textbox")).toHaveAttribute("rows", "1");
  });
});
