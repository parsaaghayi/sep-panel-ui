import React from "react";
import { fireEvent, render } from "@testing-library/react";
import Toggle from "./Toggle";

describe("Toggle", () => {
  test("render the Toggle component", () => {
    render(<Toggle status={true} disabled={true} onChange={() => console.log("hello")} />);
  });

  test("forwards the switch surface ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Toggle ref={ref} status onChange={() => {}} />);
    expect(ref.current).toHaveClass("toggle-body");
  });

  test("does not call onChange while disabled", () => {
    const onChange = jest.fn();
    const { container } = render(<Toggle status disabled onChange={onChange} />);
    fireEvent.click(container.querySelector(".toggle-body") as HTMLElement);
    expect(onChange).not.toHaveBeenCalled();
  });
});
