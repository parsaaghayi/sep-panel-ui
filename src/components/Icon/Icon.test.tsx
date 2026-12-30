import React from "react";
import { render, screen } from "@testing-library/react";
import Icon from "./Icon";
import { iconNames } from "./icons";

describe("Icon", () => {
  test("registry contains the harvested Global Icons set", () => {
    expect(iconNames.length).toBeGreaterThan(20);
    expect(iconNames).toContain("add-item");
    expect(iconNames).toContain("checkmark");
  });

  test("renders the named Figma asset at the requested size, decorative by default", () => {
    const { container } = render(<Icon name="add-item" size={20} />);
    const img = container.querySelector("img") as HTMLImageElement;
    expect(img.getAttribute("width")).toBe("20");
    expect(img.getAttribute("height")).toBe("20");
    expect(img.getAttribute("aria-hidden")).toBe("true");
  });

  test("exposes an accessible name when title is given", () => {
    render(<Icon name="magnifier" title="جستجو" />);
    expect(screen.getByRole("img", { name: "جستجو" })).toBeTruthy();
  });
});
