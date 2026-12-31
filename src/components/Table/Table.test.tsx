import React, { useState } from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Table, { type TableColumnType } from "./Table";

const rows = [{ id: "1", name: "Beta", date: new Date("2026-03-01T00:00:00Z") }, { id: "2", name: "Alpha", date: new Date("2026-03-02T00:00:00Z") }];
const columns: TableColumnType<(typeof rows)[number]>[] = [
  { key: "name", header: "Name", compare: (a, b) => a.name.localeCompare(b.name) },
  { key: "date", header: "Date", cell: { kind: "date", locale: "en-GB", options: { timeZone: "UTC" } } },
  { key: "status", header: "Status", render: () => "Open", cell: { kind: "status" } },
  { key: "icon", header: "Category", render: () => <span role="img" aria-label="Document" />, cell: { kind: "icon" } },
];

describe("Table defaults", () => {
  const defaultColumns = [
    { key: "name", header: "نام" },
    { key: "age", header: "سن", align: "end" as const },
  ];

  it("renders scoped headers and rows", () => {
    render(<Table columns={defaultColumns} rows={[{ name: "علی", age: 30 }, { name: "سارا", age: 25 }]} />);
    expect(screen.getByRole("columnheader", { name: "نام" })).toHaveAttribute("scope", "col");
    expect(screen.getByText("علی")).toBeInTheDocument();
    expect(screen.getByText("30")).toBeInTheDocument();
  });

  it("renders an empty state", () => {
    render(<Table columns={defaultColumns} rows={[]} emptyText="خالی است" />);
    expect(screen.getByText("خالی است")).toBeInTheDocument();
  });

  it("supports custom rendering", () => {
    render(<Table columns={[{ key: "name", header: "نام", render: (row) => <strong>{row.name}</strong> }]}
      rows={[{ name: "رضا" }]} />);
    expect(screen.getByText("رضا").tagName).toBe("STRONG");
  });
});

it("sorts semantic headers and selects stable keys with a mixed select-all state", () => {
  const onChange = jest.fn();
  function Harness() {
    const [selectedKeys, setSelectedKeys] = useState<React.Key[]>(["outside"]);
    return <Table rows={rows} columns={columns} rowKey={(row) => row.id} selection={{
      selectedKeys, selectAllLabel: "Select all", getRowLabel: (row) => `Select ${row.name}`,
      onChange: (keys) => { setSelectedKeys(keys); onChange(keys); },
    }} />;
  }
  render(<Harness />);
  const header = screen.getByRole("columnheader", { name: "Name" });
  fireEvent.click(within(header).getByRole("button"));
  expect(header).toHaveAttribute("aria-sort", "ascending");
  expect(screen.getAllByRole("row")[1]).toHaveTextContent("Alpha");
  const alphaRow = screen.getAllByRole("row")[1];
  expect(alphaRow.querySelector("time")).toHaveAttribute("datetime", rows[1].date.toISOString());
  expect(within(alphaRow).getByRole("img", { name: "Document" })).toBeInTheDocument();
  fireEvent.click(screen.getByRole("checkbox", { name: "Select Alpha" }));
  const selectAll = screen.getByRole("checkbox", { name: "Select all" });
  expect(selectAll).toBePartiallyChecked();
  fireEvent.click(within(header).getByRole("button"));
  expect(header).toHaveAttribute("aria-sort", "descending");
  expect(screen.getAllByRole("row")[1]).toHaveTextContent("Beta");
  expect(screen.getByRole("checkbox", { name: "Select Alpha" })).toBeChecked();
  fireEvent.click(selectAll);
  expect(selectAll).toBeChecked();
  fireEvent.click(selectAll);
  expect(onChange).toHaveBeenLastCalledWith(["outside"]);
  expect(selectAll).not.toBeChecked();
});

it("supports externally sorted rows without mutating their order", () => {
  const onSortChange = jest.fn();
  render(<Table rows={rows} columns={[{ key: "name", header: "Name", sortable: true }]}
    sort={null} onSortChange={onSortChange} />);
  fireEvent.click(screen.getByRole("button", { name: "Name" }));
  expect(onSortChange).toHaveBeenCalledWith({ key: "name", direction: "ascending" });
  expect(screen.getAllByRole("row")[1]).toHaveTextContent("Beta");
});
