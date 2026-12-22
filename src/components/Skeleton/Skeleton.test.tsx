import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Skeleton from "./Skeleton";

describe("Skeleton", () => {
  test("renders a decorative rect by default", () => {
    render(<Skeleton />);
    const el = screen.getByTestId("skeleton");
    expect(el).toHaveClass("skeleton-rect");
    expect(el).toHaveAttribute("aria-hidden", "true");
  });

  test("circle variant and explicit dimensions", () => {
    render(<Skeleton variant="circle" width={48} height="3rem" />);
    const el = screen.getByTestId("skeleton");
    expect(el).toHaveClass("skeleton-circle");
    expect(el).toHaveStyle({ width: "48px", height: "3rem" });
  });

  test("text variant renders the requested number of lines", () => {
    render(<Skeleton variant="text" lines={4} />);
    expect(screen.getByTestId("skeleton")).toHaveClass("skeleton-text");
    expect(document.querySelectorAll(".skeleton-text-line")).toHaveLength(4);
  });

  test("accepts className and style", () => {
    render(<Skeleton className="custom" style={{ opacity: 0.5 }} />);
    const el = screen.getByTestId("skeleton");
    expect(el).toHaveClass("custom");
    expect(el).toHaveStyle({ opacity: "0.5" });
  });
});
