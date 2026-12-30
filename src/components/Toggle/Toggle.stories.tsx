import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import Toggle from "./Toggle";

const meta: Meta<typeof Toggle> = {
  title: "Components/Toggle",
  component: Toggle,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    status: {
      control: { type: "boolean" },
      description: "وضعیت روشن/خاموش سوییچ",
    },
    disabled: {
      control: { type: "boolean" },
      description: "غیرفعال کردن سوییچ",
    },
    size: {
      control: { type: "radio" },
      options: ["default", "large"],
      description: "اندازه ترک در Figma: پیش‌فرض ۳۲×۱۶، بزرگ ۳۸×۲۰",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {
  render: () => <Toggle status={false} onChange={() => {}} />,
};

export const On: Story = {
  args: {
    status: true,
    onChange: () => console.log("toggle"),
  },
};

export const DisabledOff: Story = {
  args: {
    status: false,
    disabled: true,
    onChange: () => console.log("toggle"),
  },
};

export const DisabledOn: Story = {
  args: {
    status: true,
    disabled: true,
    onChange: () => console.log("toggle"),
  },
};

export const Large: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "16px", alignItems: "center" }}>
      <Toggle status onChange={() => {}} size="large" />
      <Toggle status={false} onChange={() => {}} size="large" />
      <Toggle status={false} disabled onChange={() => {}} size="large" />
    </div>
  ),
};

export const Interactive: Story = {
  render: () => {
    const [status, setStatus] = useState(false);
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "8px", alignItems: "center" }}>
        <Toggle status={status} onChange={() => setStatus((prev) => !prev)} />
        <span style={{ fontSize: "14px" }}>{status ? "روشن" : "خاموش"}</span>
      </div>
    );
  },
};

export const WithStatusText: Story = {
  render: () => {
    const [status, setStatus] = useState(false);
    return (
      <Toggle
        status={status}
        activeText="فعال"
        inactiveText="غیرفعال"
        onChange={() => setStatus((prev) => !prev)}
      />
    );
  },
};