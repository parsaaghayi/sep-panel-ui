import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import Textarea from "./Textarea";

const meta = {
  title: "sep-panel-ui/Textarea",
  component: Textarea,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    direction: { control: { type: "select" }, options: ["rtl", "ltr"] },
    valueDirection: { control: { type: "select" }, options: ["rtl", "ltr"] },
    placeholderDirection: { control: { type: "select" }, options: ["rtl", "ltr"] },
    size: { control: { type: "select" }, options: ["sm", "md", "lg"] },
    variant: { control: { type: "select" }, options: ["outlined", "filled", "standard"] },
  },
} satisfies Meta<typeof Textarea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: {
    id: "bio",
    label: "Bio",
    hint: "Shown on your public profile",
    placeholder: "Tell us about yourself",
    maxLength: 280,
    value: "",
    onChange: () => {},
  },
  render: (args) => {
    const [value, setValue] = useState("");
    return (
      <div style={{ width: "400px" }}>
        <Textarea {...args} value={value} onChange={setValue} />
      </div>
    );
  },
};

export const Autosize: Story = {
  args: { id: "notes", label: "Notes", value: "", onChange: () => {} },
  render: (args) => {
    const [value, setValue] = useState("Type and watch me grow…");
    return (
      <div style={{ width: "400px" }}>
        <Textarea {...args} value={value} onChange={setValue} autosize />
      </div>
    );
  },
};
