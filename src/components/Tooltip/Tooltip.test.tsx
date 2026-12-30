import React from "react";
import { render, screen, fireEvent, act } from "@testing-library/react";
import "@testing-library/jest-dom";
import Tooltip from "./Tooltip";

describe("Tooltip", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  test("shows on focus (keyboard) with aria-describedby, hides on blur", () => {
    render(
      <Tooltip content="Helps you" delay={0}>
        <button type="button">Info</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Info" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    fireEvent.focus(trigger);
    act(() => {
      jest.runAllTimers();
    });
    const tip = screen.getByRole("tooltip");
    expect(tip).toHaveTextContent("Helps you");
    expect(trigger).toHaveAttribute("aria-describedby", tip.id);
    fireEvent.blur(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });

  test("shows on hover and hides on leave; Escape hides", () => {
    render(
      <Tooltip content="Hover tip" delay={0}>
        <button type="button">Hover me</button>
      </Tooltip>,
    );
    const trigger = screen.getByRole("button", { name: "Hover me" });
    fireEvent.mouseEnter(trigger);
    act(() => {
      jest.runAllTimers();
    });
    expect(screen.getByRole("tooltip")).toBeInTheDocument();
    fireEvent.keyDown(trigger, { key: "Escape" });
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
    fireEvent.mouseEnter(trigger);
    act(() => {
      jest.runAllTimers();
    });
    fireEvent.mouseLeave(trigger);
    expect(screen.queryByRole("tooltip")).not.toBeInTheDocument();
  });
});
