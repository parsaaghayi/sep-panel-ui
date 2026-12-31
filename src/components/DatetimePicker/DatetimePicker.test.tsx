import React, { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import { axe } from "jest-axe";
import DatetimePicker from "./DatetimePicker";
import TimePicker from "../TimePicker/TimePicker";
import Modal from "../Modal";

it("selects and emits canonical times from localized options, including an off-step value", () => {
  const onChange = jest.fn();
  render(<TimePicker defaultValue="09:17" label="ساعت" onChange={onChange} />);
  const input = screen.getByRole("combobox", { name: "ساعت" });
  expect(input).toHaveAttribute("dir", "rtl");
  expect(input).toHaveTextContent("۰۹:۱۷");
  fireEvent.keyDown(input, { key: "ArrowDown" });
  expect(input).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("option", { name: "۰۹:۱۷" })).toHaveAttribute("aria-selected", "true");
  fireEvent.click(screen.getByRole("option", { name: "۰۹:۳۰" }));
  expect(onChange).toHaveBeenLastCalledWith("09:30");
  expect(input).toHaveAttribute("aria-expanded", "false");
  expect(input).toHaveTextContent("۰۹:۳۰");
});

it("keeps independent date and time selections inside one group", async () => {
  const onChange = jest.fn();
  const { container } = render(
    <DatetimePicker
      label="Schedule"
      locale="en"
      defaultValue={{ date: new Date(2026, 5, 15), time: null }}
      onChange={onChange}
    />,
  );
  const group = screen.getByRole("group", { name: "Schedule" });
  const date = within(group).getByRole("combobox", { name: "Date" });
  const time = within(group).getByRole("combobox", { name: "Time" });
  expect(group).toHaveAttribute("dir", "ltr");
  expect(await axe(container)).toHaveNoViolations();
  fireEvent.click(time);
  const list = within(group).getByRole("listbox");
  fireEvent.click(within(list).getByRole("option", { name: "10:00" }));
  fireEvent.keyDown(date, { key: "ArrowDown" });
  const calendar = within(group).getByRole("dialog", { name: "Calendar" });
  expect(date).toHaveAttribute("aria-controls", calendar.id);
  expect(calendar).toContainElement(document.activeElement as HTMLElement);
  fireEvent.click(within(calendar).getByRole("button", { name: "20" }));
  expect(onChange).toHaveBeenLastCalledWith({ date: new Date(2026, 5, 20), time: "10:00" });
  expect(date).toHaveAttribute("aria-expanded", "false");
  expect(date).toHaveFocus();
});

it.each([false, true])("closes each popup before its modal with portal=%s", (portal) => {
  function Harness() {
    const [show, setShow] = useState(true);
    return (
      <Modal title="Booking" showModal={show} setShowModal={setShow}>
        <DatetimePicker locale="en" portal={portal} timeProps={{ searchable: true }} />
      </Modal>
    );
  }
  render(<Harness />);
  const modal = screen.getByRole("dialog", { name: "Booking" });
  const date = within(modal).getByRole("combobox", { name: "Date" });
  const time = within(modal).getByRole("combobox", { name: "Time" });
  fireEvent.keyDown(date, { key: "ArrowDown" });
  const calendar = screen.getByRole("dialog", { name: "Calendar" });
  expect(modal.contains(calendar)).toBe(!portal);
  fireEvent.keyDown(document.activeElement!, { key: "Escape" });
  expect(modal).toBeInTheDocument();
  expect(date).toHaveFocus();
  expect(date).toHaveAttribute("aria-expanded", "false");
  fireEvent.keyDown(time, { key: "ArrowDown" });
  expect(modal.contains(screen.getByRole("listbox"))).toBe(!portal);
  const search = screen.getByRole("textbox", { name: "Search times" });
  expect(search).toHaveFocus();
  fireEvent.keyDown(search, { key: "Escape" });
  expect(modal).toBeInTheDocument();
  expect(time).toHaveFocus();
  expect(time).toHaveAttribute("aria-expanded", "false");
  fireEvent.keyDown(time, { key: "Escape" });
  expect(modal).not.toBeInTheDocument();
});
