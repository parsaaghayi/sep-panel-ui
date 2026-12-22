import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import PinInput from "./PinInput";

function Harness(props: Partial<React.ComponentProps<typeof PinInput>>) {
  const [value, setValue] = React.useState("");
  return <PinInput length={4} value={value} onChange={setValue} {...props} />;
}

const boxes = () =>
  Array.from(document.querySelectorAll<HTMLInputElement>(".pinInput-box"));

describe("PinInput", () => {
  test("typing advances focus and onChange yields the joined string", () => {
    const onChange = jest.fn();
    render(<PinInput length={4} onChange={onChange} aria-label="Code" />);
    const [b0, b1] = boxes();
    b0.focus();
    fireEvent.change(b0, { target: { value: "1" } });
    expect(onChange).toHaveBeenLastCalledWith("1");
    expect(document.activeElement).toBe(b1);

    fireEvent.change(b1, { target: { value: "2" } });
    expect(onChange).toHaveBeenLastCalledWith("12");
  });

  test("onComplete fires once when all boxes are filled", () => {
    const onComplete = jest.fn();
    render(<Harness length={4} onComplete={onComplete} />);
    const [b0, b1, b2, b3] = boxes();
    fireEvent.change(b0, { target: { value: "1" } });
    fireEvent.change(b1, { target: { value: "2" } });
    fireEvent.change(b2, { target: { value: "3" } });
    expect(onComplete).not.toHaveBeenCalled();
    fireEvent.change(b3, { target: { value: "4" } });
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(onComplete).toHaveBeenCalledWith("1234");
    // overwriting a filled box must not re-fire completion
    fireEvent.change(b3, { target: { value: "9" } });
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  test("backspace clears current box, then moves to and clears previous", () => {
    const onChange = jest.fn();
    render(<PinInput length={4} defaultValue="12" onChange={onChange} />);
    const [, b1, b2] = boxes();
    b2.focus();
    fireEvent.keyDown(b2, { key: "Backspace" });
    expect(onChange).toHaveBeenLastCalledWith("1");
    expect(document.activeElement).toBe(b1);

    fireEvent.keyDown(b1, { key: "Backspace" });
    expect(onChange).toHaveBeenLastCalledWith("");
    expect(boxes()[0].value).toBe("");
  });

  test("pasting a full code distributes it across boxes and completes", () => {
    const onComplete = jest.fn();
    render(<Harness onComplete={onComplete} />);
    const [b0] = boxes();
    b0.focus();
    fireEvent.paste(b0, { clipboardData: { getData: () => "9876" } });
    expect(boxes().map((b) => b.value).join("")).toBe("9876");
    expect(onComplete).toHaveBeenCalledWith("9876");
    expect(document.activeElement).toBe(boxes()[3]);
  });

  test("masked boxes, autocomplete, inputMode, disabled and error states", () => {
    const { rerender } = render(<Harness masked errorMessage="Wrong code" />);
    const all = boxes();
    expect(all[0]).toHaveAttribute("type", "password");
    expect(all[0]).toHaveAttribute("autocomplete", "one-time-code");
    expect(all[1]).toHaveAttribute("autocomplete", "off");
    expect(all[0]).toHaveAttribute("inputmode", "numeric");
    expect(all[0]).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Wrong code");

    rerender(<Harness disabled />);
    expect(boxes()[0]).toBeDisabled();
  });

  test("non-numeric characters are rejected in numeric mode", () => {
    const onChange = jest.fn();
    render(<PinInput length={4} onChange={onChange} />);
    fireEvent.change(boxes()[0], { target: { value: "a" } });
    expect(onChange).not.toHaveBeenCalledWith("a");
    expect(boxes()[0].value).toBe("");
  });

  test("RTL: container dir, first box first in DOM (logical start)", () => {
    render(<Harness dir="rtl" />);
    const container = boxes()[0].closest(".pinInput-container")!;
    expect(container).toHaveAttribute("dir", "rtl");
    expect(boxes()).toHaveLength(4);
  });

  test("label and hint render with aria wiring", () => {
    render(<Harness label="Verification code" hint="We sent a code" />);
    expect(screen.getByText("Verification code")).toHaveAttribute("for", expect.stringContaining("pin-input"));
    expect(screen.getByText("We sent a code")).toBeInTheDocument();
    expect(boxes()[0].getAttribute("aria-describedby")).toContain("-hint");
  });
});
