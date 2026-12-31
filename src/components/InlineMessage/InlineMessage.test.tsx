import React, { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import InlineMessage from "./InlineMessage";
import Modal from "../Modal";

it("exposes the dialog and respects controlled state and hidden icon", () => {
  const onOpenChange = jest.fn();
  const { rerender } = render(
    <InlineMessage title="Details" open={false} onOpenChange={onOpenChange} icon={null}>
      Panel
    </InlineMessage>,
  );
  const button = screen.getByRole("button", { name: "Details" });
  fireEvent.click(button);
  expect(onOpenChange).toHaveBeenLastCalledWith(true);
  expect(button).toHaveAttribute("aria-expanded", "false");
  rerender(
    <InlineMessage title="Details" open onOpenChange={onOpenChange} icon={null}>
      Panel
    </InlineMessage>,
  );
  expect(button).toHaveAttribute(
    "aria-controls",
    screen.getByRole("dialog", { name: "Details" }).id,
  );
  expect(button.querySelector("img")).not.toBeInTheDocument();
  fireEvent.pointerDown(document.body);
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

it("tabs into a portalled dialog in a modal and closes the dialog first", () => {
  function Harness() {
    const [show, setShow] = useState(true);
    return (
      <Modal title="Settings" showModal={show} setShowModal={setShow}>
        <InlineMessage title="Details" portal>
          <button type="button">Action</button>
        </InlineMessage>
      </Modal>
    );
  }
  render(<Harness />);
  const modal = screen.getByRole("dialog", { name: "Settings" });
  const trigger = within(modal).getByRole("button", { name: "Details" });
  trigger.focus();
  fireEvent.click(trigger);
  const action = screen.getByRole("button", { name: "Action" });
  expect(modal).not.toContainElement(action);
  fireEvent.keyDown(trigger, { key: "Tab" });
  expect(action).toHaveFocus();
  fireEvent.keyDown(action, { key: "Escape" });
  expect(trigger).toHaveFocus();
  expect(screen.queryByRole("dialog", { name: "Details" })).not.toBeInTheDocument();
  fireEvent.keyDown(trigger, { key: "Escape" });
  expect(modal).not.toBeInTheDocument();
});
