import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import EmptyState from "./EmptyState";

describe("EmptyState", () => {
  test("renders title, description, illustration and action", () => {
    render(
      <EmptyState
        illustration={<span data-testid="illus" />}
        title="چیزی نیست"
        description="هنوز داده‌ای ثبت نشده است"
        action={<button type="button">افزودن</button>}
      />,
    );
    expect(screen.getByTestId("illus")).toBeInTheDocument();
    expect(screen.getByText("چیزی نیست")).toBeInTheDocument();
    expect(screen.getByText("هنوز داده‌ای ثبت نشده است")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "افزودن" })).toBeInTheDocument();
  });
});
