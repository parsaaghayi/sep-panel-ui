import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Table, { type TableColumnType } from "./Table";
import Document from "../../images/figma-icons/global/calendar.svg";

const meta: Meta = { title: "Components/Table" };
export default meta;
type Story = StoryObj<typeof meta>;

function ProjectTable({ rtl }: { rtl: boolean }) {
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>(["alpha"]);
  const rows = [
    {
      id: "alpha",
      name: rtl ? "پروژهٔ آلفا" : "Project Alpha",
      date: new Date(2026, 1, 21),
      active: rtl ? "فعال" : "Active",
    },
    {
      id: "beta",
      name: rtl ? "پروژهٔ بتا" : "Project Beta",
      date: new Date(2026, 1, 19),
      active: rtl ? "پیش‌نویس" : "Draft",
    },
  ];
  const columns: TableColumnType<(typeof rows)[number]>[] = [
    {
      key: "name",
      header: rtl ? "پروژه" : "Project",
      compare: (a, b) => a.name.localeCompare(b.name),
    },
    {
      key: "date",
      header: rtl ? "تاریخ" : "Date",
      cell: { kind: "date", locale: rtl ? "fa-IR" : "en-GB" },
      compare: (a, b) => a.date.getTime() - b.date.getTime(),
    },
    { key: "active", header: rtl ? "وضعیت" : "Status", cell: { kind: "status", color: "success" } },
    {
      key: "icon",
      header: rtl ? "نوع" : "Type",
      cell: { kind: "icon" },
      render: () => (
        <img src={Document} alt={rtl ? "زمان‌بندی" : "Schedule"} width={16} height={16} />
      ),
    },
  ];
  return (
    <div dir={rtl ? "rtl" : "ltr"}>
      <Table
        columns={columns}
        rows={rows}
        rowKey={(row) => row.id}
        caption={rtl ? "پروژه‌ها" : "Projects"}
        selection={{
          selectedKeys,
          onChange: setSelectedKeys,
          getRowLabel: (row) => row.name,
          selectAllLabel: rtl ? "انتخاب همه" : "Select all",
        }}
      />
    </div>
  );
}

export const SortAndSelect: Story = {
  render: () => (
    <div style={{ display: "grid", maxWidth: 720, gap: 24 }}>
      <ProjectTable rtl />
      <ProjectTable rtl={false} />
    </div>
  ),
};
