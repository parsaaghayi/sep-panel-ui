import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Avatar, { AvatarGroup } from "./index";

const meta: Meta<typeof Avatar> = {
  title: "Components/Avatar",
  component: Avatar,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Icon: Story = {
  render: () => <Avatar />,
};

export const Pic: Story = {
  args: {
    picUrl:
      "https://www.safirstores.com/_next/image?url=https%3A%2F%2Fwww.safirstores.com%2Fimage%2Fnew%20banner%20toofan%2F430%20x%20360%20%20real-min3.jpg&w=640&q=75",
  },
};

export const CustomClass: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "center" }}>
      <Avatar className="extra-class" />
      <span style={{ fontSize: "12px", color: "#666" }}>className اضافی</span>
    </div>
  ),
};

/** Figma: Avatar sizes + presence status. */
export const SizesAndStatus: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      {(["xs", "sm", "md", "lg", "xl"] as const).map((size) => (
        <Avatar key={size} initials={size.toUpperCase()} size={size} status="online" />
      ))}
      <Avatar initials="BW" status="busy" />
      <Avatar initials="AW" status="away" />
      <Avatar initials="OF" status="offline" />
    </div>
  ),
};

/** Figma: Avatar group with overflow (mirrors in RTL). */
export const Group: Story = {
  render: () => (
    <AvatarGroup
      items={[
        { initials: "AA" },
        { initials: "BB" },
        { initials: "CC" },
        { initials: "DD" },
        { initials: "EE" },
      ]}
      max={3}
    />
  ),
};