import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import InlineEdit from "./InlineEdit";

describe("InlineEdit", () => {
  test("click to edit, Enter commits", () => {
    const onCommit = jest.fn();
    render(<InlineEdit value="عنوان" onCommit={onCommit} aria-label="عنوان" />);
    fireEvent.click(screen.getByRole("button"));
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "عنوان جدید" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(onCommit).toHaveBeenCalledWith("عنوان جدید");
  });

  test("Escape cancels without committing", () => {
    const onCommit = jest.fn();
    const onCancel = jest.fn();
    render(<InlineEdit value="اصل" onCommit={onCommit} onCancel={onCancel} />);
    fireEvent.click(screen.getByRole("button"));
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "تغییر" } });
    fireEvent.keyDown(input, { key: "Escape" });
    expect(onCommit).not.toHaveBeenCalled();
    expect(onCancel).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("button")).toHaveTextContent("اصل");
  });

  test("blur commits", () => {
    const onCommit = jest.fn();
    render(<InlineEdit value="الف" onCommit={onCommit} />);
    fireEvent.click(screen.getByRole("button"));
    const input = screen.getByRole("textbox");
    fireEvent.change(input, { target: { value: "ب" } });
    fireEvent.blur(input);
    expect(onCommit).toHaveBeenCalledWith("ب");
  });
});
