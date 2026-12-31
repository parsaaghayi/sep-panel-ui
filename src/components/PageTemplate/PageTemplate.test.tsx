import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Navigation from "../Navigation";
import PageTemplate from "./PageTemplate";

it("renders the original header, body and footer slots", () => {
  render(
    <PageTemplate header={<h1>عنوان</h1>} footer={<button type="button">ذخیره</button>}>
      محتوا
    </PageTemplate>,
  );
  expect(screen.getByRole("heading", { name: "عنوان" })).toBeInTheDocument();
  expect(screen.getByRole("main")).toHaveTextContent("محتوا");
  expect(screen.getByRole("button", { name: "ذخیره" })).toBeInTheDocument();
  expect(document.querySelector(".pageTemplate-scrollable")).not.toBeNull();
});

it("collapses the product landmark without hiding global navigation or page content", () => {
  const onNavigationCollapsedChange = jest.fn();
  render(<PageTemplate direction="rtl" navigationMode="collapsible" onNavigationCollapsedChange={onNavigationCollapsedChange}
    collapseNavigationLabel="Collapse" expandNavigationLabel="Expand"
    globalNavigation={<Navigation variant="global" aria-label="Global" items={[{ label: "Home", href: "/" }]} />}
    productNavigation={<Navigation variant="product" aria-label="Product" items={[{ label: "Reports", href: "/reports", current: true }]} />}>
    Page content
  </PageTemplate>);
  expect(screen.getByRole("link", { name: "Reports" })).toHaveAttribute("aria-current", "page");
  const toggle = screen.getByRole("button", { name: "Collapse" });
  fireEvent.click(toggle);
  expect(toggle).toHaveAttribute("aria-expanded", "false");
  expect(onNavigationCollapsedChange).toHaveBeenLastCalledWith(true);
  expect(screen.queryByRole("navigation", { name: "Product" })).not.toBeInTheDocument();
  expect(screen.getByRole("navigation", { name: "Global" })).toBeVisible();
  expect(screen.getByRole("main")).toHaveTextContent("Page content");
  fireEvent.click(toggle);
  expect(screen.getByRole("navigation", { name: "Product" })).toBeVisible();
});
