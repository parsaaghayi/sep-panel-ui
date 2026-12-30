import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import PageTemplate from "./PageTemplate";

describe("PageTemplate", () => {
  test("renders header/body/footer slots", () => {
    render(
      <PageTemplate header={<h1>عنوان</h1>} footer={<button type="button">ذخیره</button>}>
        محتوا
      </PageTemplate>,
    );
    expect(screen.getByRole("heading", { name: "عنوان" })).toBeInTheDocument();
    expect(screen.getByText("محتوا")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "ذخیره" })).toBeInTheDocument();
    expect(document.querySelector(".pageTemplate-scrollable")).not.toBeNull();
  });
});
