import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import FieldStatus from "./FieldStatus";

const meta: Meta<typeof FieldStatus> = {
  title: "Components/FieldStatus",
  component: FieldStatus,
  tags: ["autodocs"],
  argTypes: {
    kind: {
      control: { type: "select" },
      options: ["loading", "error", "empty", "guidance", "success"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const guidance: Story = {
  args: { kind: "guidance", message: "رمز عبور باید حداقل ۸ کاراکتر باشد." },
};

export const success: Story = {
  args: { kind: "success", message: "اطلاعات با موفقیت ذخیره شد." },
};

export const errorWithRetry: Story = {
  args: {
    kind: "error",
    message: "دریافت اطلاعات ناموفق بود.",
    onRetry: () => alert("retry"),
  },
};

export const loading: Story = {
  args: { kind: "loading", message: "در حال بررسی..." },
};

export const empty: Story = {
  args: { kind: "empty", message: "موردی برای نمایش وجود ندارد." },
};

export const srOnly: Story = {
  render: () => (
    <div>
      <label htmlFor="sr-status">نام</label>
      <input id="sr-status" aria-describedby="sr-status-message" />
      <FieldStatus id="sr-status-message" kind="error" message="نام الزامی است." srOnly />
    </div>
  ),
};
