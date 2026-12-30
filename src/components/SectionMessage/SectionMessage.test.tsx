import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import SectionMessage from "./SectionMessage";

describe("SectionMessage", () => {
  test("title/description/action and kind", () => {
    render(
      <SectionMessage kind="success" title="تمام شد" description="عملیات موفق بود" action={<span>مشاهده</span>} />,
    );
    expect(screen.getByText("تمام شد")).toBeInTheDocument();
    expect(screen.getByText("عملیات موفق بود")).toBeInTheDocument();
    expect(screen.getByText("مشاهده")).toBeInTheDocument();
  });
});
