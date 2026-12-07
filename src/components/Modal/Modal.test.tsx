import React, { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Modal from "./Modal";

const ModalHost = ({
  onClickOutClose,
  onSubmit = () => {},
}: {
  onClickOutClose?: boolean;
  onSubmit?: () => void;
}) => {
  const [showModal, setShowModal] = useState(false);
  const [closedCount, setClosedCount] = useState(0);
  return (
    <div>
      <button type="button" onClick={() => setShowModal(true)}>
        open
      </button>
      <span data-testid="closed-count">{closedCount}</span>
      <Modal
        title="test modal"
        showModal={showModal}
        setShowModal={setShowModal}
        submitButtonLabel="تأیید"
        cancelButtonLabel="انصراف"
        onSubmit={onSubmit}
        onClickOutClose={onClickOutClose}
        onClose={() => setClosedCount((value) => value + 1)}
      >
        <p>test description of modal</p>
      </Modal>
    </div>
  );
};

const openModal = () => {
  const trigger = screen.getByRole("button", { name: "open" });
  trigger.focus();
  fireEvent.click(trigger);
  return trigger;
};

describe("Modal", () => {
  test("renders an accessible modal dialog named by its title", () => {
    render(<ModalHost />);
    openModal();

    const dialog = screen.getByRole("dialog", { name: "test modal" });
    expect(dialog).toHaveAttribute("aria-modal", "true");
    expect(dialog).toHaveAttribute("aria-labelledby");
    expect(screen.getByText("test description of modal")).toBeInTheDocument();
  });

  test("moves focus into the dialog and restores it on close", () => {
    render(<ModalHost />);
    const trigger = openModal();

    const dialog = screen.getByRole("dialog");
    expect(dialog.contains(document.activeElement)).toBe(true);

    fireEvent.click(screen.getByRole("button", { name: "انصراف" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();
  });

  test("closes on Escape and reports onClose", () => {
    render(<ModalHost />);
    openModal();

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(screen.getByTestId("closed-count")).toHaveTextContent("1");
  });

  test("does not close on Escape when closeOnEscape is disabled", () => {
    const Host = () => {
      const [showModal, setShowModal] = useState(true);
      return (
        <Modal
          title="locked"
          showModal={showModal}
          setShowModal={setShowModal}
          closeOnEscape={false}
        >
          <p>body</p>
        </Modal>
      );
    };
    render(<Host />);
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  test("closes on backdrop click only when onClickOutClose allows it", () => {
    const { unmount } = render(<ModalHost onClickOutClose={true} />);
    openModal();
    fireEvent.click(screen.getByTestId("modal-backdrop"));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    unmount();

    render(<ModalHost onClickOutClose={false} />);
    openModal();
    fireEvent.click(screen.getByTestId("modal-backdrop"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  test("does not close when clicking inside the dialog body", () => {
    render(<ModalHost onClickOutClose={true} />);
    openModal();

    fireEvent.click(screen.getByRole("dialog"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
  });

  test("locks background scroll while open and restores it on close", () => {
    render(<ModalHost />);
    openModal();
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.keyDown(document, { key: "Escape" });
    expect(document.body.style.overflow).toBe("");
  });

  test("cycles Tab focus inside the dialog", () => {
    render(<ModalHost />);
    openModal();

    const dialog = screen.getByRole("dialog");
    const buttons = Array.from(dialog.querySelectorAll("button"));
    expect(buttons.length).toBeGreaterThan(0);

    buttons[buttons.length - 1].focus();
    fireEvent.keyDown(document, { key: "Tab" });
    expect(document.activeElement).toBe(buttons[0]);

    buttons[0].focus();
    fireEvent.keyDown(document, { key: "Tab", shiftKey: true });
    expect(document.activeElement).toBe(buttons[buttons.length - 1]);
  });

  test("renders a submit-only footer and calls onSubmit", () => {
    const onSubmit = jest.fn();
    const Host = () => {
      const [showModal, setShowModal] = useState(true);
      return (
        <Modal
          title="submit only"
          showModal={showModal}
          setShowModal={setShowModal}
          submitButtonLabel="ذخیره"
          onSubmit={onSubmit}
        >
          <p>body</p>
        </Modal>
      );
    };
    render(<Host />);
    fireEvent.click(screen.getByRole("button", { name: "ذخیره" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
