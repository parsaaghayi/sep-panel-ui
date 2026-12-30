import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Mention from "./Mention";

describe("Mention", () => {
  test("renders @name", () => {
    render(<Mention name="parsa" />);
    expect(screen.getByText("parsa")).toBeInTheDocument();
    expect(screen.getByText("@")).toBeInTheDocument();
  });
});
