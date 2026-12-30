import React, { useState } from "react";
import { fireEvent, render } from "@testing-library/react";
import Checkbox from "./Checkbox";

const CheckboxHost = () => {
  const [checked, setChecked] = useState(false);
  return <Checkbox checked={checked} id="test" onChange={setChecked} />;
};

describe("Checkbox", () => {
  test("render the Checkbox component", () => {
    render(<CheckboxHost />);
  });

  test("toggles checked state on click", () => {
    const { container } = render(<CheckboxHost />);
    const input = container.querySelector("input[type='checkbox']");
    expect(input).not.toBeChecked();
    fireEvent.click(input as Element);
    expect(input).toBeChecked();
  });

  test("forwards the native input ref", () => {
    const ref = React.createRef<HTMLInputElement>();
    const { container } = render(
      <Checkbox ref={ref} checked={false} id="ref-checkbox" onChange={() => {}} />,
    );
    expect(ref.current).toBe(container.querySelector("input[type='checkbox']"));
  });

  test("indeterminate shows mixed state on the native input", () => {
    const { container } = render(
      <Checkbox checked={false} indeterminate id="mix-checkbox" onChange={() => {}} />,
    );
    const input = container.querySelector("input[type='checkbox']") as HTMLInputElement;
    expect(input.indeterminate).toBe(true);
    expect(input).toHaveAttribute("aria-checked", "mixed");
    expect(container.querySelector(".checkbox-square.indeterminate")).not.toBeNull();
  });

  test("ReactNode label renders", () => {
    render(
      <Checkbox checked id="node-checkbox" label={<span>Agree</span>} onChange={() => {}} />,
    );
    expect(document.body.textContent).toContain("Agree");
  });
});
