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

  test("uses labels.retry when retryText is not given", () => {
    render(
      <FieldStatus kind="error" message="Network" onRetry={() => {}} labels={{ retry: "حتماً" }} />,
    );
    expect(screen.getByRole("button", { name: "حتماً" })).toBeInTheDocument();
  });

  test("retryText takes precedence over labels.retry", () => {
    render(
      <FieldStatus
        kind="error"
        message="Network"
        onRetry={() => {}}
        retryText="Explicit"
        labels={{ retry: "From labels" }}
      />,
    );
    expect(screen.getByRole("button", { name: "Explicit" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "From labels" })).not.toBeInTheDocument();
  });

  test("defaults the retry button to the Persian label", () => {
    render(<FieldStatus kind="error" message="Network" onRetry={() => {}} />);
    expect(screen.getByRole("button", { name: "تلاش مجدد" })).toBeInTheDocument();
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
