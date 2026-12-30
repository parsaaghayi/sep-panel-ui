import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Badge, { type BadgeColorType } from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Components/Badge",
  component: Badge,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    count: { control: "number", description: "عدد نمایش‌داده‌شده" },
    color: {
      control: "select",
      options: [
        "default",
        "primary",
        "success",
        "warning",
        "danger",
        "neutral",
        "successLight",
        "dangerLight",
      ],
      description: "رنگ بج در Figma (solid و light)",
    },
    dot: { control: "boolean", description: "نمایش نقطه‌ای بدون متن" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const COLORS: BadgeColorType[] = [
  "primary",
  "success",
  "warning",
  "danger",
  "neutral",
  "successLight",
  "dangerLight",
];

/** Figma: solid + light color variants, counts and dot. */
export const Colors: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
      {COLORS.map((c) => (
        <Badge key={c} count={5} color={c} />
      ))}
      {COLORS.map((c) => (
        <Badge key={`${c}-dot`} dot color={c} />
      ))}
      <Badge count={120} color="primary" />
      <Badge count={0} showZero color="neutral" />
    </div>
  ),
};

export const Default: Story = {
  args: { count: 3, color: "primary" },
};

/** Figma: badge overlaid on a button corner. */
export const Overlay: Story = {
  render: () => (
    <span className="badge-anchor">
      <button type="button">پیام‌ها</button>
      <Badge count={9} color="danger" />
    </span>
  ),
};
