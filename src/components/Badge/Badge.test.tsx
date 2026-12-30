import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Badge from "./Badge";

describe("Badge", () => {
  test("renders count text and caps at max", () => {
    const { rerender } = render(<Badge count={5} />);
    expect(screen.getByText("5")).toBeInTheDocument();
    rerender(<Badge count={150} />);
    expect(screen.getByText("99+")).toBeInTheDocument();
    rerender(<Badge count={150} max={999} />);
    expect(screen.getByText("150")).toBeInTheDocument();
  });

  test("hides zero unless showZero", () => {
    const { rerender, container } = render(<Badge count={0} />);
    expect(container.firstChild).toBeNull();
    rerender(<Badge count={0} showZero />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  test("children content and colors", () => {
    render(<Badge color="danger">جدید</Badge>);
    const badge = screen.getByText("جدید");
    expect(badge).toHaveClass("badge-danger");
  });

  test("dot variant is decorative", () => {
    render(<Badge dot aria-label="New" />);
    const badge = screen.getByRole("img", { name: "New" });
    expect(badge).toHaveClass("badge-dot");
  });
});
