import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Avatar, { AvatarGroup } from "./index";
// Figma-exported avatar images (ADS Components - RTL → Avatar Images),
// sliced losslessly from the original 40×40 tiles in src/images/figma-strips.
import meeple1 from "../../images/figma-avatars/meeples-01.png";
import meeple2 from "../../images/figma-avatars/meeples-02.png";
import human1 from "../../images/figma-avatars/humans-01.png";
import project1 from "../../images/figma-avatars/projects-01.png";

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

/** Figma avatar images (Meeples / Humans / Projects tiles) at several sizes. */
export const Pic: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <Avatar picUrl={meeple1} size="xl" status="online" alt="Meeple 1" />
      <Avatar picUrl={meeple2} size="lg" status="busy" alt="Meeple 2" />
      <Avatar picUrl={human1} size="md" status="away" alt="Human 1" />
      <Avatar picUrl={project1} size="sm" status="offline" alt="Project 1" />
      <Avatar picUrl={meeple1} size="xs" alt="Meeple 1 small" />
    </div>
  ),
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