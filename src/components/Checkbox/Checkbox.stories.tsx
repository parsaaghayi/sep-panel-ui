import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import Checkbox from "./Checkbox";

const meta: Meta<typeof Checkbox> = {
  title: "Components/Checkbox",
  component: Checkbox,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    checked: {
      control: { type: "boolean" },
    },
    disabled: {
      control: { type: "boolean" },
    },
    required: {
      control: { type: "boolean" },
    },
    invalid: {
      control: { type: "boolean" },
      description: "حالت خطا (بوردر قرمز Figma)",
    },
    indeterminate: {
      control: { type: "boolean" },
      description: "حالت نامعین (dash)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Unchecked: Story = {
  args: {
    id: "checkbox-1",
    label: "موافقم",
    checked: false,
    onChange: () => console.log("change"),
  },
};

export const Checked: Story = {
  args: {
    id: "checkbox-2",
    label: "توافق نامه خوانده شده",
    checked: true,
    onChange: () => console.log("change"),
  },
};

export const Required: Story = {
  args: {
    id: "checkbox-3",
    label: "شرایط را می‌پذیرم",
    checked: false,
    required: true,
    onChange: () => console.log("change"),
  },
};

export const Disabled: Story = {
  args: {
    id: "checkbox-4",
    label: "غیرفعال",
    checked: true,
    disabled: true,
    onChange: () => console.log("change"),
  },
};

/** Figma: error state — red border; checked keeps the blue fill. */
export const Invalid: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <Checkbox id="checkbox-invalid-1" label="خطا: مورد الزامی" checked={false} invalid onChange={() => {}} />
      <Checkbox id="checkbox-invalid-2" label="خطا با انتخاب" checked invalid onChange={() => {}} />
    </div>
  ),
};

/** Figma: indeterminate (mixed) state — dash glyph. */
export const Indeterminate: Story = {
  args: {
    id: "checkbox-indeterminate",
    label: "انتخاب جزئی",
    checked: false,
    indeterminate: true,
    onChange: () => console.log("change"),
  },
};

export const Interactive: Story = {
  render: () => {
    const [checked, setChecked] = useState(false);
    return (
      <Checkbox id="checkbox-interactive" label="کلیک کنید" checked={checked} onChange={setChecked} />
    );
  },
};