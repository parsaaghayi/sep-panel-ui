import React from "react";
import { render, screen } from "@testing-library/react";
import Spinner from "./Spinner";

describe("Spinner", () => {
  test("is decorative and hidden from assistive technology by default", () => {
    render(<Spinner />);
    const spinner = screen.getByTestId("spinner");
    expect(spinner).toHaveAttribute("aria-hidden", "true");
    expect(spinner).not.toHaveAttribute("role");
  });

  test("exposes a live status when a label is provided", () => {
    render(<Spinner label="Loading results" />);
    const spinner = screen.getByRole("status", { name: "Loading results" });
    expect(spinner).not.toHaveAttribute("aria-hidden");
  });

  test("applies size and color classes", () => {
    render(<Spinner size="lg" color="neutral" className="custom" />);
    const spinner = screen.getByTestId("spinner");
    expect(spinner).toHaveClass("spinner-lg");
    expect(spinner).toHaveClass("spinner-neutral");
    expect(spinner).toHaveClass("custom");
  });

  test("inverse and currentColor variants render", () => {
    const { rerender } = render(<Spinner color="inverse" />);
    expect(screen.getByTestId("spinner")).toHaveClass("spinner-inverse");
    rerender(<Spinner color="currentColor" />);
    expect(screen.getByTestId("spinner")).toHaveClass("spinner-currentColor");
  });
});
