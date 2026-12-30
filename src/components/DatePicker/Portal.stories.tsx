import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import DatePicker from "./DatePicker";

const meta = {
  title: "sep-panel-ui/DatePicker Portal",
  component: DatePicker,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof DatePicker>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ScrollableModalBody: Story = {
  args: {
    id: "portal-birthdate",
    label: "تاریخ تولد",
    placeholder: "تاریخ را انتخاب کنید",
    value: null,
    onChange: () => {},
    portal: true,
    direction: "rtl",
  },
  render: (args) => {
    const [value, setValue] = useState<Date | null>(null);
    return (
      <div
        dir="rtl"
        style={{
          width: 420,
          height: 320,
          display: "flex",
          flexDirection: "column",
          border: "1px solid #dfe1e6",
          borderRadius: 8,
          overflow: "hidden",
        }}
      >
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #dfe1e6", fontWeight: 600 }}>
          فیلتر پیشرفته
        </div>
        <div style={{ flex: 1, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 16 }}>
          <p style={{ margin: 0 }}>ابتدای بدنهٔ اسکرولی</p>
          <DatePicker {...args} value={value} onChange={setValue} />
          {Array.from({ length: 12 }, (_, i) => (
            <p key={i} style={{ margin: 0 }}>
              ردیف اسکرولی {i + 1}
            </p>
          ))}
        </div>
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid #dfe1e6",
            display: "flex",
            justifyContent: "flex-end",
            gap: 8,
          }}
        >
          <button type="button">بستن</button>
          <button type="button">اعمال فیلتر</button>
        </div>
      </div>
    );
  },
};
