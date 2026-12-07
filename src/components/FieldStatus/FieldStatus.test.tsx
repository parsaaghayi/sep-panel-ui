import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import FieldStatus from "./FieldStatus";

describe("FieldStatus", () => {
  test("renders a polite status for guidance", () => {
    render(<FieldStatus kind="guidance" message="Only letters" id="hint" />);
    const status = screen.getByRole("status");
    expect(status).toHaveAttribute("id", "hint");
    expect(status).toHaveAttribute("aria-live", "polite");
    expect(screen.getByText("Only letters")).toBeInTheDocument();
  });

  test("renders errors as assertive alerts", () => {
    render(<FieldStatus kind="error" message="Required" />);
    const alert = screen.getByRole("alert");
    expect(alert).toHaveAttribute("aria-live", "assertive");
  });

  test("renders a retry button only for errors with onRetry", () => {
    const onRetry = jest.fn();
    render(<FieldStatus kind="error" message="Network" onRetry={onRetry} retryText="Retry" />);
    const button = screen.getByRole("button", { name: "Retry" });
    fireEvent.click(button);
    expect(onRetry).toHaveBeenCalledTimes(1);
  });

  test("renders nothing for empty optional content", () => {
    const { container } = render(<FieldStatus kind="guidance" />);
    expect(container).toBeEmptyDOMElement();
  });

  test("renders a decorative spinner while loading", () => {
    render(<FieldStatus kind="loading" message="Loading" />);
    expect(screen.getByText("Loading")).toBeInTheDocument();
    expect(screen.getByTestId("spinner")).toHaveAttribute("aria-hidden", "true");
  });
});
