import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import EmptyState from "./EmptyState";
import Button from "../Button/Button";
// Figma spot-illustration stand-in (Meeples tile from the Avatar Images set).
import meeple from "../../images/figma-avatars/meeples-01.png";

const meta: Meta<typeof EmptyState> = {
  title: "Components/EmptyState",
  component: EmptyState,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma: illustration + title + description + primary action. */
export const Default: Story = {
  render: () => (
    <EmptyState
      illustration={<img src={meeple} alt="" style={{ width: 200, height: 200, objectFit: "contain" }} />}
      title="چیزی اینجا نیست"
      description="وقتی آیتمی وجود داشته باشد اینجا نمایش داده می‌شود."
      action={<Button label="ایجاد آیتم اول" colorType="primary" />}
    />
  ),
};

export const TextOnly: Story = {
  args: {
    title: "نتیجه‌ای یافت نشد",
    description: "عبارت دیگری را امتحان کنید یا فیلترها را تغییر دهید.",
  },
};
