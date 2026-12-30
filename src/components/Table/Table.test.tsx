import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Table from "./Table";

const columns = [
  { key: "name", header: "نام" },
  { key: "age", header: "سن", align: "end" as const },
];

describe("Table", () => {
  test("renders headers and rows with scope", () => {
    render(
      <Table
        columns={columns}
        rows={[
          { name: "علی", age: 30 },
          { name: "سارا", age: 25 },
        ]}
      />,
    );
    expect(screen.getByRole("columnheader", { name: "نام" })).toBeInTheDocument();
    expect(screen.getByText("علی")).toBeInTheDocument();
    expect(screen.getByText("30")).toBeInTheDocument();
  });

  test("empty state", () => {
    render(<Table columns={columns} rows={[]} emptyText="خالی است" />);
    expect(screen.getByText("خالی است")).toBeInTheDocument();
  });

  test("custom render", () => {
    render(
      <Table
        columns={[{ key: "name", header: "نام", render: (row) => <strong>{row.name}</strong> }]}
        rows={[{ name: "رضا" }]}
      />,
    );
    expect(screen.getByText("رضا").tagName).toBe("STRONG");
  });
});
