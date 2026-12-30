import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Blanket from "./Blanket";

const meta: Meta<typeof Blanket> = {
  title: "Components/Blanket",
  component: Blanket,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    dimmed: { control: "boolean", description: "پس‌زمینهٔ تیره (Figma: ‏N100A در ۵۴٪)" },
    busy: { control: "boolean", description: "اعلان ناحیهٔ در حال بارگذاری" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const Frame = ({ children }: { children: React.ReactNode }) => (
  <div style={{ position: "relative", height: 180, border: "1px solid #dfe1e6", borderRadius: 4 }}>
    <div style={{ padding: 16 }}>
      <p style={{ margin: "0 0 8px" }}>محتوای زیر لایه</p>
      <button type="button">دکمه</button>
    </div>
    {children}
  </div>
);

/** Figma: dimmed blanket over content. */
export const Dimmed: Story = {
  render: () => (
    <Frame>
      <Blanket busy>در حال بارگذاری…</Blanket>
    </Frame>
  ),
};

export const Transparent: Story = {
  render: () => (
    <Frame>
      <Blanket dimmed={false}>لایهٔ شفاف</Blanket>
    </Frame>
  ),
};
