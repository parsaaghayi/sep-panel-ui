import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import DatePicker2 from "./DatePicker2";

const meta: Meta<typeof DatePicker2> = {
  title: "Components/DatePicker2",
  component: DatePicker2,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma calendar popup with the Persian preset. */
export const Persian: Story = {
  render: () => {
    const [value, setValue] = useState<Date | null>(null);
    return (
      <div style={{ maxWidth: 320 }}>
        <DatePicker2
          preset="persian"
          label="تاریخ"
          value={value}
          onChange={(v) => setValue(v as Date | null)}
        />
      </div>
    );
  },
};

/** Figma calendar popup, Gregorian/English. */
export const Gregorian: Story = {
  render: () => {
    const [value, setValue] = useState<Date | null>(null);
    return (
      <div style={{ maxWidth: 320 }}>
        <DatePicker2
          calendar="gregorian"
          locale="en"
          label="Date"
          value={value}
          onChange={(v) => setValue(v as Date | null)}
        />
      </div>
    );
  },
};

/** With min/max bounds (out-of-range days are grayed out). */
export const Bounded: Story = {
  render: () => {
    const [value, setValue] = useState<Date | null>(
      new Date(new Date().getFullYear(), new Date().getMonth(), 15),
    );
    const now = new Date();
    return (
      <div style={{ maxWidth: 320 }}>
        <DatePicker2
          preset="persian"
          label="بازهٔ مجاز"
          value={value}
          minDate={new Date(now.getFullYear(), now.getMonth(), 5)}
          maxDate={new Date(now.getFullYear(), now.getMonth(), 25)}
          onChange={(v) => setValue(v as Date | null)}
        />
      </div>
    );
  },
};
