import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import MultiSelect from "./MultiSelect";
import type { SelectOptionType } from "../SelectInput/SelectInput";

const meta = {
  title: "sep-panel-ui/MultiSelect",
  component: MultiSelect,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    direction: { control: { type: "select" }, options: ["rtl", "ltr"] },
    valueDirection: { control: { type: "select" }, options: ["rtl", "ltr"] },
    placeholderDirection: { control: { type: "select" }, options: ["rtl", "ltr"] },
    dropdownPosition: {
      control: { type: "select" },
      options: ["auto", "bottom", "bottom-start", "bottom-end", "top", "top-start", "top-end"],
    },
  },
} satisfies Meta<typeof MultiSelect>;

export default meta;
type Story = StoryObj<typeof meta>;

const roles = [
  { label: "Admin", value: "admin" },
  { label: "Editor", value: "editor" },
  { label: "Viewer", value: "viewer" },
  { label: "Auditor", value: "auditor" },
];

export const Basic: Story = {
  args: {
    id: "roles-story",
    label: "Roles",
    placeHolder: "Select roles",
    menuItems: roles,
    selectedOptions: [],
    setSelectedOptions: () => {},
    onChange: () => {},
  },
  render: (args) => {
    const [selected, setSelected] = useState<SelectOptionType[]>([
      { label: "Editor", value: "editor" },
    ]);
    return (
      <div style={{ width: 360 }}>
        <MultiSelect {...args} selectedOptions={selected} setSelectedOptions={setSelected} />
      </div>
    );
  },
};

export const GroupedRtl: Story = {
  args: {
    id: "roles-grouped",
    label: "نقش‌های کاربر",
    placeHolder: "نقش‌ها را انتخاب کنید",
    direction: "rtl",
    required: true,
    menuItems: [
      {
        label: "داخلی",
        options: [
          { label: "مدیر", value: "admin" },
          { label: "ویرایشگر", value: "editor" },
        ],
      },
      {
        label: "خارجی",
        options: [
          { label: "بازبین", value: "viewer" },
          { label: "مهمان", value: "guest" },
        ],
      },
    ],
    selectedOptions: [],
    setSelectedOptions: () => {},
    onChange: () => {},
  },
  render: (args) => {
    const [selected, setSelected] = useState<SelectOptionType[]>([]);
    return (
      <div style={{ width: 360 }}>
        <MultiSelect {...args} selectedOptions={selected} setSelectedOptions={setSelected} />
      </div>
    );
  },
};
