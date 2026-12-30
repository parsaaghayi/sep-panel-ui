import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Flag from "./Flag";

describe("Flag", () => {
  test("title/description and kind role", () => {
    render(<Flag kind="success" title="انجام شد" description="ذخیره شد" />);
    expect(screen.getByText("انجام شد")).toBeInTheDocument();
    expect(screen.getByText("ذخیره شد")).toBeInTheDocument();
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  test("error is alert; close hides and calls onClose", () => {
    const onClose = jest.fn();
    render(<Flag kind="error" closable onClose={onClose} title="خطا" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "بستن" }));
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
