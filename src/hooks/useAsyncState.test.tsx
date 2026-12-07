import React from "react";
import { render, screen } from "@testing-library/react";
import { useAsyncState, type UseAsyncStateOptions } from "./useAsyncState";

const Probe = (props: UseAsyncStateOptions) => {
  const state = useAsyncState(props);
  return (
    <output
      data-testid="probe"
      data-status={state.status}
      data-blocked={String(state.isBlocked)}
      data-empty={String(state.isEmpty)}
      data-error={String(state.hasError)}
    >
      {state.message ?? ""}
    </output>
  );
};

const read = () => {
  const node = screen.getByTestId("probe");
  return {
    status: node.getAttribute("data-status"),
    blocked: node.getAttribute("data-blocked"),
    text: node.textContent,
  };
};

describe("useAsyncState", () => {
  test("content state has no message and is not blocked", () => {
    render(<Probe />);
    expect(read()).toEqual({ status: "content", blocked: "false", text: "" });
  });

  test("loading wins over error and empty", () => {
    render(
      <Probe loading loadingText="Loading" errorMessage="Error" emptyText="Empty" isEmpty />,
    );
    expect(read()).toEqual({ status: "loading", blocked: "true", text: "Loading" });
  });

  test("loading falls back to a default label", () => {
    render(<Probe loading />);
    expect(read().text).toBe("در حال بارگذاری...");
  });

  test("error wins over empty and blocks interaction", () => {
    render(<Probe errorMessage="Boom" emptyText="Empty" isEmpty />);
    expect(read()).toEqual({ status: "error", blocked: "true", text: "Boom" });
  });

  test("empty only appears when emptyText is provided for an empty set", () => {
    const { rerender } = render(<Probe isEmpty />);
    expect(read()).toEqual({ status: "content", blocked: "false", text: "" });

    rerender(<Probe isEmpty emptyText="Nothing here" />);
    expect(read()).toEqual({ status: "empty", blocked: "false", text: "Nothing here" });
  });

  test("disabled blocks interaction without changing the status", () => {
    render(<Probe disabled emptyText="Empty" isEmpty />);
    expect(read()).toEqual({ status: "empty", blocked: "true", text: "Empty" });
  });
});
