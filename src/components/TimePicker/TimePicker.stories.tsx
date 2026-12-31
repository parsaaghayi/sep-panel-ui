import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import TimePicker from "./TimePicker";

const meta: Meta<typeof TimePicker> = {
  title: "Components/TimePicker",
  component: TimePicker,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Directions: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, maxWidth: 320 }}>
      <TimePicker label="ساعت شروع" locale="fa" defaultValue="09:30" searchable />
      <TimePicker label="Start time" locale="en" minuteStep={15} />
    </div>
  ),
};
