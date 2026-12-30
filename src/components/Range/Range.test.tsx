import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Range from "./Range";

describe("Range", () => {
  test("controlled value, change emits number", () => {
    const onChange = jest.fn();
    render(<Range label="حجم" value={40} min={0} max={100} onChange={onChange} />);
    const slider = screen.getByRole("slider", { name: /حجم/ });
    expect(slider).toHaveValue("40");
    fireEvent.change(slider, { target: { value: "60" } });
    expect(onChange).toHaveBeenCalledWith(60);
  });

  test("uncontrolled updates displayed value", () => {
    render(<Range label="حجم" defaultValue={10} />);
    const slider = screen.getByRole("slider");
    fireEvent.change(slider, { target: { value: "25" } });
    expect(screen.getByText("25")).toBeInTheDocument();
  });

  test("disabled blocks interaction", () => {
    render(<Range label="حجم" disabled />);
    expect(screen.getByRole("slider")).toBeDisabled();
  });
});
