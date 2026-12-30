import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Blanket from "./Blanket";

describe("Blanket", () => {
  test("renders children dimmed by default", () => {
    render(
      <div style={{ position: "relative" }}>
        <Blanket>در حال بارگذاری…</Blanket>
      </div>,
    );
    expect(screen.getByText("در حال بارگذاری…")).toBeInTheDocument();
    expect(document.querySelector(".blanket-dimmed")).not.toBeNull();
  });
});
