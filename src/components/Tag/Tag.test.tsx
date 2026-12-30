import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Tag from "./Tag";

describe("Tag", () => {
  test("renders children without a remove button by default", () => {
    render(<Tag>Admin</Tag>);
    expect(screen.getByText("Admin")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  test("closable renders a remove button that calls onRemove", () => {
    const onRemove = jest.fn();
    render(
      <Tag closable onRemove={onRemove}>
        Editor
      </Tag>,
    );
    fireEvent.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  test("color and icon", () => {
    render(
      <Tag color="success" icon={<span data-testid="tag-icon" />}>
        Active
      </Tag>,
    );
    expect(screen.getByTestId("tag-icon")).toBeInTheDocument();
    expect(document.querySelector(".tag-success")).not.toBeNull();
  });
});
