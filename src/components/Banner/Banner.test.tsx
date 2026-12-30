import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Banner from "./Banner";

describe("Banner", () => {
  test("renders title/message and kind class", () => {
    render(
      <Banner kind="warning" title="توجه">
        متن هشدار
      </Banner>,
    );
    expect(screen.getByText("توجه")).toBeInTheDocument();
    expect(screen.getByText("متن هشدار")).toBeInTheDocument();
    expect(document.querySelector(".banner-warning")).not.toBeNull();
  });

  test("error announces assertively, others politely", () => {
    const { rerender } = render(<Banner kind="error">خطا</Banner>);
    expect(screen.getByRole("alert")).toHaveTextContent("خطا");
    rerender(<Banner kind="info">اطلاع</Banner>);
    expect(screen.getByRole("status")).toHaveTextContent("اطلاع");
  });

  test("closable calls onClose", () => {
    const onClose = jest.fn();
    render(
      <Banner closable onClose={onClose}>
        پیام
      </Banner>,
    );
    fireEvent.click(screen.getByRole("button", { name: "بستن" }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
