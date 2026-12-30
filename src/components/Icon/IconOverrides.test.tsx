import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import Avatar from "../Avatar/Avatar";
import Banner from "../Banner/Banner";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import Checkbox from "../Checkbox/Checkbox";
import Flag from "../Flag/Flag";

const customIcon = <span data-testid="custom-icon">★</span>;

it.each([Banner, Flag])("keeps dismiss behavior when icon artwork is hidden (%p)", (Message) => {
  const onClose = jest.fn();
  const { container, rerender } = render(<Message closable closeLabel="Dismiss" onClose={onClose} />);
  expect(container.querySelectorAll("img")).toHaveLength(Message === Flag ? 2 : 1);

  rerender(<Message icon={customIcon} closable closeIcon={null} closeLabel="Dismiss" onClose={onClose} />);
  expect(screen.getByTestId("custom-icon").parentElement).toHaveAttribute("aria-hidden", "true");
  const close = screen.getByRole("button", { name: "Dismiss" });
  expect(close).toBeEmptyDOMElement();

  rerender(<Message icon={null} closable closeIcon={customIcon} closeLabel="Dismiss" onClose={onClose} />);
  expect(screen.getByTestId("custom-icon").parentElement).toHaveAttribute("aria-hidden", "true");
  expect(container.querySelector(".flag-icon, .banner-icon")).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
  expect(onClose).toHaveBeenCalledTimes(1);
});

it("keeps Flag actions and auto-dismiss when no artwork is shown", () => {
  jest.useFakeTimers();
  try {
    const onAction = jest.fn();
    const onClose = jest.fn();
    render(<Flag title="Saved" icon={null} closeIcon={null} autoDismiss={1000} onClose={onClose}
      action={<button type="button" onClick={onAction}>Undo</button>} />);

    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(onAction).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("status")).toHaveTextContent("Saved");
    act(() => jest.advanceTimersByTime(1000));
    expect(screen.queryByRole("status")).toBeNull();
    expect(onClose).toHaveBeenCalledTimes(1);
  } finally {
    jest.useRealTimers();
  }
});

it("uses separate checked and mixed artwork without changing native checkbox state", () => {
  const onChange = jest.fn();
  const props = { checked: true, id: "choice", label: "Choice", onChange };
  const { container, rerender } = render(<Checkbox {...props} />);
  const input = screen.getByRole("checkbox", { name: "Choice" });
  expect(container.querySelector(".checkbox-mark")).toHaveAttribute("width", "9");
  expect(input).toBeChecked();

  rerender(<Checkbox {...props} checkedIcon={null} />);
  expect(container.querySelector(".checkbox-square")).toBeEmptyDOMElement();
  fireEvent.click(input);
  expect(onChange).toHaveBeenCalledWith(false);

  rerender(<Checkbox {...props} indeterminate checkedIcon={null} indeterminateIcon={customIcon} />);
  expect(screen.getByTestId("custom-icon")).toBeInTheDocument();
  expect(input).toBePartiallyChecked();
});

it("lets avatar callers replace the fallback and opt out of presence while keeping the name", () => {
  const { container, rerender } = render(<Avatar alt="Alex" status="busy" />);
  expect(container.querySelector(".avatar-status img")).toHaveAttribute("width", "15");
  expect(container.querySelector(".avatar-defaultImage")).toBeInTheDocument();

  rerender(<Avatar alt="Alex" status="busy" statusIcon={null} fallbackIcon={customIcon} />);
  expect(container.querySelector(".avatar-status")).toBeNull();
  expect(screen.getByRole("img", { name: "Alex" })).toContainElement(screen.getByTestId("custom-icon"));

  rerender(<Avatar alt="Alex" status="busy" statusIcon={customIcon} initials="AL" fallbackIcon={null} />);
  expect(screen.getByTestId("custom-icon").parentElement).toHaveClass("avatar-status");
  expect(screen.getByText("AL")).toBeInTheDocument();
});

it.each(["rtl", "ltr"] as const)("keeps breadcrumb icons decorative and after-label artwork before the separator in %s", (direction) => {
  const { container } = render(<Breadcrumb direction={direction} items={[
    { label: "Home", href: "/", icon: null, trailingIcon: customIcon },
    { label: "Current" },
  ]} />);
  const link = screen.getByRole("link", { name: "Home" });
  const trailing = screen.getByTestId("custom-icon").parentElement;
  expect(link.nextElementSibling).toBe(trailing);
  expect(trailing).toHaveAttribute("aria-hidden", "true");
  expect(trailing?.nextElementSibling).toHaveClass("breadcrumb-slash");
  expect(container.querySelectorAll(".breadcrumb-icon")).toHaveLength(1);
});
