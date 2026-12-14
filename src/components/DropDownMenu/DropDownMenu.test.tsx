import React, { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import DropDownMenu from "./DropDownMenu";

const DropDownMenuHost = ({
  disabled,
  loading,
  loadingText,
  errorMessage,
  emptyText,
}: {
  disabled?: boolean;
  loading?: boolean;
  loadingText?: string;
  errorMessage?: string;
  emptyText?: string;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <DropDownMenu
      label="عنوان دکمه"
      isOpen={isOpen}
      openningDirection="end"
      setIsOpen={setIsOpen}
      disabled={disabled}
      loading={loading}
      loadingText={loadingText}
      errorMessage={errorMessage}
      emptyText={emptyText}
      isEmpty={Boolean(emptyText)}
    >
      <ul>
        <li>avali</li>
        <li>dovomi</li>
        <li>sevvomi</li>
      </ul>
    </DropDownMenu>
  );
};

const trigger = () => screen.getByRole("button", { name: "عنوان دکمه" });

describe("DropDownMenu", () => {
  test("renders a real trigger button that reports its expanded state", () => {
    render(<DropDownMenuHost />);
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
    expect(trigger()).not.toHaveAttribute("aria-controls");

    fireEvent.click(trigger());
    expect(trigger()).toHaveAttribute("aria-expanded", "true");
    expect(trigger()).toHaveAttribute("aria-controls");
    expect(screen.getByText("dovomi")).toBeInTheDocument();
  });

  test("toggles closed when the trigger is clicked again", () => {
    render(<DropDownMenuHost />);
    fireEvent.click(trigger());
    fireEvent.click(trigger());
    expect(screen.queryByText("dovomi")).not.toBeInTheDocument();
    expect(trigger()).toHaveAttribute("aria-expanded", "false");
  });

  test("closes on Escape and restores focus to the trigger", () => {
    render(<DropDownMenuHost />);
    fireEvent.click(trigger());
    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByText("dovomi")).not.toBeInTheDocument();
    expect(trigger()).toHaveFocus();
  });

  test("closes when clicking outside", () => {
    render(<DropDownMenuHost />);
    fireEvent.click(trigger());
    expect(screen.getByText("dovomi")).toBeInTheDocument();

    fireEvent.mouseDown(document.body);
    expect(screen.queryByText("dovomi")).not.toBeInTheDocument();
  });

  test("does not open while disabled", () => {
    render(<DropDownMenuHost disabled />);
    expect(trigger()).toBeDisabled();
    fireEvent.click(trigger());
    expect(screen.queryByText("dovomi")).not.toBeInTheDocument();
  });

  test("renders loading, error and empty states instead of children", () => {
    const { unmount } = render(<DropDownMenuHost loading loadingText="Loading menu" />);
    fireEvent.click(trigger());
    expect(screen.getByText("Loading menu")).toBeInTheDocument();
    expect(screen.queryByText("dovomi")).not.toBeInTheDocument();
    unmount();

    const withError = render(<DropDownMenuHost errorMessage="Menu failed" />);
    fireEvent.click(trigger());
    expect(screen.getByRole("alert")).toHaveTextContent("Menu failed");
    withError.unmount();

    render(<DropDownMenuHost emptyText="Nothing to show" />);
    fireEvent.click(trigger());
    expect(screen.getByText("Nothing to show")).toBeInTheDocument();
  });

  test("forwards a ref to the trigger button while preserving Escape focus restore", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(
      <DropDownMenu
        ref={ref}
        label="Ref menu"
        isOpen
        setIsOpen={() => {}}
        openningDirection="end"
      >
        <div>Menu content</div>
      </DropDownMenu>,
    );
    expect(ref.current).toBe(screen.getByRole("button", { name: /Ref menu/ }));
    fireEvent.keyDown(document, { key: "Escape" });
    expect(ref.current).toHaveFocus();
  });
});
