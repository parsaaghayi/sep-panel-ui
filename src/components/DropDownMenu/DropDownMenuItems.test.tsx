import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import DropDownMenu from "./DropDownMenu";
import DropDownMenuItems from "./DropDownMenuItems";

const items = [
  { value: "a", label: "Alpha" },
  { value: "b", label: "Beta", disabled: true },
];

it("exposes native checkbox and radio state and preserves disabled items", () => {
  const onChange = jest.fn();
  const { rerender } = render(
    <DropDownMenuItems
      kind="checkbox"
      label="Columns"
      items={items}
      value={[]}
      onChange={onChange}
    />,
  );
  expect(screen.getByRole("group", { name: "Columns" })).toBeVisible();
  expect(screen.getByRole("checkbox", { name: "Beta" })).toBeDisabled();
  fireEvent.click(screen.getByRole("checkbox", { name: "Alpha" }));
  expect(onChange).toHaveBeenLastCalledWith(["a"]);
  rerender(
    <DropDownMenuItems kind="radio" label="Order" items={items} value={null} onChange={onChange} />,
  );
  fireEvent.click(screen.getByRole("radio", { name: "Alpha" }));
  expect(onChange).toHaveBeenLastCalledWith("a");
});

it("dispatches an export action inside an opt-in portal and restores focus on Escape", () => {
  const onSelect = jest.fn();
  function Harness() {
    const [open, setOpen] = useState(false);
    return (
      <DropDownMenu label="Export" openningDirection="end" isOpen={open} setIsOpen={setOpen} portal>
        <DropDownMenuItems kind="export" items={items} onSelect={onSelect} />
      </DropDownMenu>
    );
  }
  const { container } = render(<Harness />);
  const trigger = screen.getByRole("button", { name: "Export" });
  fireEvent.click(trigger);
  const action = screen.getByRole("button", { name: "Alpha" });
  expect(container).not.toContainElement(action);
  fireEvent.pointerDown(action);
  fireEvent.click(action);
  expect(onSelect).toHaveBeenLastCalledWith("a");
  fireEvent.keyDown(action, { key: "Escape" });
  expect(trigger).toHaveFocus();
  expect(trigger).toHaveAttribute("aria-expanded", "false");
});
