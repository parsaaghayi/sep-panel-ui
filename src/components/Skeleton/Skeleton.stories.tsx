import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Skeleton from "./Skeleton";

const meta = {
  title: "sep-panel-ui/Skeleton",
  component: Skeleton,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    variant: { control: { type: "select" }, options: ["rect", "circle", "text"] },
  },
} satisfies Meta<typeof Skeleton>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Rect: Story = { args: { width: 240, height: 96 } };

export const Circle: Story = { args: { variant: "circle", width: 56, height: 56 } };

export const Text: Story = {
  args: { variant: "text", lines: 4 },
  render: (args) => (
    <div style={{ width: 320 }}>
      <Skeleton {...args} />
    </div>
  ),
};

export const CardPlaceholder: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 320 }}>
      <Skeleton variant="circle" width={48} height={48} />
      <Skeleton variant="text" lines={3} />
      <Skeleton width="100%" height={36} />
    </div>
  ),
};
