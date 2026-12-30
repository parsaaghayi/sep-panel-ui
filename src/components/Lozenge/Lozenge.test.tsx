import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Lozenge from "./Lozenge";

describe("Lozenge", () => {
  test("renders label with color class", () => {
    render(<Lozenge color="success">فعال</Lozenge>);
    const el = screen.getByText("فعال").closest(".lozenge")!;
    expect(el).toHaveClass("lozenge-success");
  });
});
