import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import DatePicker2 from "./DatePicker2";

describe("DatePicker2 (Figma calendar)", () => {
  test("opens the Figma calendar and emits the picked date", () => {
    const onChange = jest.fn();
    render(<DatePicker2 preset="persian" aria-label="تاریخ" onChange={onChange} />);
    fireEvent.click(screen.getByLabelText("تاریخ"));
    expect(document.querySelector(".dp2-calendar")).not.toBeNull();
    expect(document.querySelectorAll(".dp2-day").length).toBe(42);
    // Pick day 15 of the viewed month.
    const day15 = [...document.querySelectorAll(".dp2-day")].find((el) => el.textContent === "۱۵");
    expect(day15).toBeTruthy();
    fireEvent.click(day15 as HTMLElement);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.calls[0][0]).toBeInstanceOf(Date);
  });

  test("navigation moves between months and header opens month view", () => {
    render(<DatePicker2 preset="persian" aria-label="تاریخ" onChange={() => {}} />);
    fireEvent.click(screen.getByLabelText("تاریخ"));
    const label = document.querySelector(".dp2-headerLabel") as HTMLElement;
    const before = label.textContent;
    fireEvent.click(screen.getByLabelText("بعدی"));
    expect(document.querySelector(".dp2-headerLabel")?.textContent).not.toBe(before);
    fireEvent.click(document.querySelector(".dp2-headerLabel") as HTMLElement);
    expect(document.querySelector(".dp2-monthGrid")).not.toBeNull();
    expect(document.querySelectorAll(".dp2-month")).toHaveLength(12);
  });
});
