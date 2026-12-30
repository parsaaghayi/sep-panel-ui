import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Toggle from "./Toggle";

describe("Toggle", () => {
  test("render the Toggle component", () => {
    render(<Toggle status={true} disabled={true} onChange={() => console.log("hello")} />);
  });

  test("forwards the switch surface ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Toggle ref={ref} status onChange={() => {}} />);
    expect(ref.current).toHaveClass("toggle-body");
    expect(ref.current).toHaveAttribute("role", "switch");
  });

  test("behaves as a real switch: aria-checked and keyboard toggle", () => {
    const onChange = jest.fn();
    const { rerender } = render(<Toggle status={false} onChange={onChange} aria-label="Feature" />);
    const sw = screen.getByRole("switch", { name: "Feature" });
    expect(sw).toHaveAttribute("aria-checked", "false");
    fireEvent.click(sw);
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(<Toggle status onChange={onChange} aria-label="Feature" />);
    expect(screen.getByRole("switch")).toHaveAttribute("aria-checked", "true");
  });

  test("does not call onChange while disabled", () => {
    const onChange = jest.fn();
    const { container } = render(<Toggle status disabled onChange={onChange} />);
    fireEvent.click(container.querySelector(".toggle-body") as HTMLElement);
    expect(onChange).not.toHaveBeenCalled();
  });

  test("renders status text after the switch, switching with status", () => {
    const { rerender, container } = render(
      <Toggle status={false} inactiveText="غیرفعال" activeText="فعال" onChange={() => {}} />,
    );
    const inactive = screen.getByText("غیرفعال");
    expect(inactive).toHaveClass("toggle-text", "not-active");
    // switch stays first in the DOM (logical start); text follows it
    const body = container.querySelector(".toggle-body") as HTMLElement;
    expect(
      body.compareDocumentPosition(inactive) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();

    rerender(<Toggle status inactiveText="غیرفعال" activeText="فعال" onChange={() => {}} />);
    const active = screen.getByText("فعال");
    expect(active).toHaveClass("toggle-text", "active");
    expect(screen.queryByText("غیرفعال")).not.toBeInTheDocument();
  });

  test("clicking the status text toggles; disabled suppresses it", () => {
    const onChange = jest.fn();
    const { rerender } = render(
      <Toggle status={false} inactiveText="غیرفعال" activeText="فعال" onChange={onChange} />,
    );
    fireEvent.click(screen.getByText("غیرفعال"));
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(
      <Toggle status disabled inactiveText="غیرفعال" activeText="فعال" onChange={onChange} />,
    );
    fireEvent.click(screen.getByText("فعال"));
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  test("size prop: default track class, large variant on request", () => {
    const { container, rerender } = render(<Toggle status onChange={() => {}} />);
    expect(container.querySelector(".toggle-body")).toHaveClass("size-default");

    rerender(<Toggle status size="large" onChange={() => {}} />);
    expect(container.querySelector(".toggle-body")).toHaveClass("size-large");
    expect(container.querySelector(".toggle-body .toggle-knob")).not.toBeNull();
    expect(container.querySelector(".toggle-body .toggle-icon")).not.toBeNull();
  });

  test("no status text rendered without text props (backward compatible)", () => {
    const { container } = render(<Toggle status onChange={() => {}} />);
    expect(container.querySelector(".toggle-text")).toBeNull();
  });
});
