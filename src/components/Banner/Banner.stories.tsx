import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Banner from "./Banner";

const meta: Meta<typeof Banner> = {
  title: "Components/Banner",
  component: Banner,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    kind: {
      control: "radio",
      options: ["info", "success", "warning", "error"],
      description: "نوع بنر در Figma: اطلاعات/موفقیت/هشدار/خطا",
    },
    closable: { control: "boolean", description: "نمایش دکمهٔ بستن" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

/** Figma: solid centered banners per kind. */
export const Kinds: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <Banner kind="info">این یک پیام اطلاع‌رسانی در بنر است</Banner>
      <Banner kind="success">عملیات با موفقیت انجام شد</Banner>
      <Banner kind="warning">توجه: قبل از ادامه این هشدار را بخوانید</Banner>
      <Banner kind="error">خطا رخ داده است؛ دوباره تلاش کنید</Banner>
    </div>
  ),
};

export const WithTitleAndClose: Story = {
  render: () => (
    <Banner kind="warning" title="هشدار" closable onClose={() => {}}>
      مهلت ویرایش اطلاعات رو به پایان است
    </Banner>
  ),
};

export const Default: Story = {
  args: { kind: "info", children: "پیام بنر" },
};
