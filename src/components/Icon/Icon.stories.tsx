import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Icon from "./Icon";
import { iconNames } from "./icons";

const meta: Meta<typeof Icon> = {
  title: "Components/Icon",
  component: Icon,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: "select",
      options: iconNames,
      description: "نام آیکون Figma (ست Global Icons)",
    },
    size: { control: "number", description: "اندازهٔ رندر به پیکسل" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Every harvested Figma icon in the Global Icons set. */
export const Gallery: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, 96px)",
        gap: 16,
      }}
    >
      {iconNames.map((name) => (
        <div
          key={name}
          style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}
        >
          <Icon name={name} />
          <span style={{ fontSize: 11, color: "#42526e", textAlign: "center" }}>{name}</span>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon name="add-item" size={16} />
      <Icon name="add-item" size={20} />
      <Icon name="add-item" size={24} />
      <Icon name="add-item" size={32} />
      <Icon name="magnifier" size={24} title="جستجو" />
    </div>
  ),
};

export const Default: Story = {
  args: { name: "add-item", size: 24 },
};
