import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import SelectInput, { type SelectOptionType } from "./SelectInput";

/**
 * The portal story lives with SelectInput; the matching DatePicker story is
 * in DatePicker/Portal.stories.tsx. Both show a scrollable modal body with
 * fixed header/footer so the popover is never clipped by `overflow`.
 */
const meta = {
  title: "sep-panel-ui/SelectInput Portal",
  component: SelectInput,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
} satisfies Meta<typeof SelectInput>;

export default meta;
type Story = StoryObj<typeof meta>;

const statuses = [
  { label: "فعال", value: "active" },
  { label: "غیرفعال", value: "inactive" },
  { label: "در انتظار", value: "pending" },
  { label: "حذف‌شده", value: "deleted" },
];

export const ScrollableModalBody: Story = {
  args: {
    id: "portal-status",
    label: "وضعیت",
    placeHolder: "انتخاب وضعیت",
    menuItems: statuses,
    selectedOption: null,
    setSelectedOption: () => {},
    onChange: () => {},
    portal: true,
    direction: "rtl",
  },
  render: (args) => {
    const [selected, setSelected] = useState<SelectOptionType | null>(null);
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
          <SelectInput
            {...args}
            selectedOption={selected}
            setSelectedOption={setSelected}
            onChange={() => {}}
          />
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
