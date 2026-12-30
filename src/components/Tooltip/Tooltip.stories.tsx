import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Tooltip from "./Tooltip";

const meta: Meta<typeof Tooltip> = {
  title: "Components/Tooltip",
  component: Tooltip,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    content: { control: "text", description: "متن تول‌تیپ" },
    placement: {
      control: "radio",
      options: ["top", "bottom", "left", "right"],
      description: "جهت نمایش نسبت به تریگر",
    },
    truncate: {
      control: "boolean",
      description: "Figma: Truncate — یک خط با ellipsis",
    },
    wrap: {
      control: "boolean",
      description: "Figma: Wrap — شکست خط در چند خط",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const longText =
  "این یک متن طولانی برای تول‌تیپ است که اگر اجازه داشته باشد در چند خط می‌شکند و اگر Wrap خاموش باشد روی یک خط کشیده می‌شود";

export const Default: Story = {
  render: () => (
    <Tooltip content="کوتاه و مختصر">
      <button type="button">هاور کن</button>
    </Tooltip>
  ),
};

export const Wrap: Story = {
  render: () => (
    <Tooltip content={longText} wrap>
      <button type="button">متن بلند (Wrap)</button>
    </Tooltip>
  ),
};

export const NoWrap: Story = {
  render: () => (
    <Tooltip content={longText} wrap={false}>
      <button type="button">متن بلند (بدون Wrap)</button>
    </Tooltip>
  ),
};

export const Truncate: Story = {
  render: () => (
    <Tooltip content={longText} truncate>
      <button type="button">متن بلند (Truncate)</button>
    </Tooltip>
  ),
};
