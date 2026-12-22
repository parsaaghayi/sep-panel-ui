import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import PinInput from "./PinInput";

const meta = {
  title: "sep-panel-ui/PinInput",
  component: PinInput,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  argTypes: {
    length: { control: { type: "number" } },
    masked: { control: { type: "boolean" } },
    type: { control: { type: "select" }, options: ["numeric", "alphanumeric"] },
    dir: { control: { type: "select" }, options: ["rtl", "ltr"] },
  },
} satisfies Meta<typeof PinInput>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  args: { length: 6, label: "Verification code", hint: "We sent a 6-digit code" },
  render: (args) => {
    const [code, setCode] = useState("");
    const [done, setDone] = useState("");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <PinInput
          {...args}
          value={code}
          onChange={setCode}
          onComplete={(full) => setDone(`Complete: ${full}`)}
        />
        {done ? <span>{done}</span> : null}
      </div>
    );
  },
};

export const MaskedRtl: Story = {
  args: { length: 4, masked: true, dir: "rtl", label: "PIN" },
  render: (args) => {
    const [code, setCode] = useState("");
    return <PinInput {...args} value={code} onChange={setCode} />;
  },
};
