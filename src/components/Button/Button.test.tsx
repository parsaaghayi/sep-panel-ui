import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Button from "./Button";

describe("Button", () => {
  test("renders the label and defaults to type=button", () => {
    render(<Button label="This is a test button" colorType="base" />);
    const button = screen.getByRole("button", { name: "This is a test button" });
    expect(button).toHaveAttribute("type", "button");
  });

  test("preserves submit and reset types", () => {
    const { rerender } = render(<Button label="Save" type="submit" />);
    expect(screen.getByRole("button")).toHaveAttribute("type", "submit");

    rerender(<Button label="Save" type="reset" />);
    expect(screen.getByRole("button")).toHaveAttribute("type", "reset");
  });

  test("calls onClick when enabled", () => {
    const onClick = jest.fn();
    render(<Button label="Run" onClick={onClick} />);
    fireEvent.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  test("blocks clicks while loading and exposes aria-busy", () => {
    const onClick = jest.fn();
    render(<Button label="Saving" loading onClick={onClick} />);

    const button = screen.getByRole("button", { name: "Saving" });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute("aria-busy", "true");

    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  test("keeps the accessible name while loading", () => {
    render(<Button label="Deleting" loading />);
    expect(screen.getByRole("button", { name: "Deleting" })).toBeInTheDocument();
  });

  test("blocks clicks when disabled", () => {
    const onClick = jest.fn();
    render(<Button label="Nope" disabled onClick={onClick} />);

    const button = screen.getByRole("button", { name: "Nope" });
    expect(button).toBeDisabled();
    expect(button).not.toHaveAttribute("aria-busy");

    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  test("renders decorative icons and hasMore without noisy alt text", () => {
    const { rerender, container } = render(
      <Button label="Add" fistIconSrc="/add.svg" lastIconSrc="/chevron.svg" />,
    );
    const images = container.querySelectorAll("img");
    expect(images).toHaveLength(2);
    images.forEach((image) => {
      expect(image).toHaveAttribute("alt", "");
      expect(image).toHaveAttribute("aria-hidden", "true");
    });

    rerender(<Button label="More" hasMore />);
    expect(screen.getByRole("button", { name: "More" })).toBeInTheDocument();
  });

  test("forwards the button ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Button ref={ref} label="Ref" />);
    expect(ref.current).toBe(screen.getByRole("button", { name: "Ref" }));
  });

  test("supports firstIconSrc while preserving the legacy fistIconSrc alias", () => {
    const { container, rerender } = render(
      <Button label="Legacy" fistIconSrc="/legacy.svg" />,
    );
    expect(container.querySelector(".first-icon")).toHaveAttribute("src", "/legacy.svg");

    rerender(<Button label="Preferred" fistIconSrc="/legacy.svg" firstIconSrc="/first.svg" />);
    expect(container.querySelector(".first-icon")).toHaveAttribute("src", "/first.svg");
  });
});
