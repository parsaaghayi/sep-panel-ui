import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Navigation from "./Navigation";

describe("Navigation", () => {
  test("renders nav landmark with current page", () => {
    render(
      <Navigation
        items={[
          { label: "خانه", href: "/" },
          { label: "گزارش‌ها", href: "/reports", current: true },
        ]}
      />,
    );
    const nav = screen.getByRole("navigation");
    expect(nav).toHaveAttribute("aria-label", "Navigation");
    expect(screen.getByRole("link", { name: "گزارش‌ها" })).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("link", { name: "خانه" })).not.toHaveAttribute("aria-current");
  });
});
