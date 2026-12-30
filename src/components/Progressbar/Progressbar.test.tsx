import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Progressbar from "./Progressbar";

describe("Progressbar", () => {
  test("renders ARIA progressbar with value", () => {
    render(<Progressbar filled={40} />);
    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuenow", "40");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
  });

  test("complete defaults to success color; explicit color wins", () => {
    const { rerender } = render(<Progressbar filled={100} />);
    expect(document.querySelector(".progressbar-fill-success")).not.toBeNull();
    rerender(<Progressbar filled={100} color="danger" showValue label="آپلود" />);
    expect(document.querySelector(".progressbar-fill-danger")).not.toBeNull();
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(screen.getByText("آپلود")).toBeInTheDocument();
  });

  test("size class", () => {
    render(<Progressbar filled={10} size="lg" />);
    expect(document.querySelector(".progressbar-lg")).not.toBeNull();
  });
});
