import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import FormField from "./FormField";

const meta: Meta<typeof FormField> = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const fieldStyle = { padding: "6px 8px", borderRadius: "3px", border: "1px solid #dfe1e6" };

export const guidance: Story = {
  render: () => (
    <FormField id="username" label="نام کاربری" required guidMessage="فقط حروف انگلیسی.">
      {(control) => <input style={fieldStyle} {...control} />}
    </FormField>
  ),
};

export const error: Story = {
  render: () => (
    <FormField id="phone" label="شماره تماس" errorMessage="شماره وارد شده معتبر نیست.">
      {(control) => <input style={fieldStyle} {...control} />}
    </FormField>
  ),
};

export const success: Story = {
  render: () => (
    <FormField id="code" label="کد تأیید" successMessage="کد تأیید شد.">
      {(control) => <input style={fieldStyle} {...control} />}
    </FormField>
  ),
};
