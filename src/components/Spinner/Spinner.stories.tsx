import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Spinner from "./Spinner";

const meta: Meta<typeof Spinner> = {
  title: "Components/Spinner",
  component: Spinner,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    size: { control: { type: "select" }, options: ["sm", "md", "lg"] },
    color: { control: { type: "select" }, options: ["primary", "neutral", "inherit"] },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const primary: Story = {
  args: { size: "md", color: "primary" },
};

export const sizes: Story = {
  render: () => (
    <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
      <Spinner size="sm" label="Loading small" />
      <Spinner size="md" label="Loading medium" />
      <Spinner size="lg" label="Loading large" />
    </div>
  ),
};

export const insideButton: Story = {
  render: () => (
    <button type="button" disabled style={{ display: "inline-flex", gap: "8px" }}>
      <Spinner size="sm" color="neutral" />
      ذخیره در حال انجام است
    </button>
  ),
};
