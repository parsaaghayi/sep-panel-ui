import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Button from "./Button";
import React from "react";
// Figma-exported icons (user-exported from ADS Components - RTL) — no hotlinks.
import figmaIconA from "../../images/figma-icons/frame-1000005749.svg";
import figmaIconB from "../../images/figma-icons/frame-1000005751.svg";

const meta = {
  title: "Components/Button",
  component: Button,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    colorType: {
      control: { type: "select" },
      options: ["base", "primary", "secondary", "warning", "danger", "link", "subtle", "subtleLink"],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    type: {
      control: { type: "select" },
      options: ["submit", "reset", "button"],
    },
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;
function onClickFunction() {
  console.log("this is button onClick function");
}

const colors = ["base", "primary", "secondary", "warning", "danger", "link", "subtle", "subtleLink"] as const;

export const Base: Story = {
  args: {
    label: "base button",
    fistIconSrc: figmaIconA,
    disabled: false,
    onClick: onClickFunction,
    loading: false,
  },
};
export const Primary: Story = {
  args: {
    label: "primary button",
    type: "button",
    colorType: "primary",
    loading: false,
    lastIconSrc: figmaIconB,
  },
};
export const Secondary: Story = {
  args: {
    label: "secondary button",
    type: "button",
    colorType: "secondary",
    loading: false,
    lastIconSrc: figmaIconB,
  },
};
export const Warning: Story = {
  args: {
    label: "warning button",
    loading: false,
    colorType: "warning",
    fistIconSrc: figmaIconA,
  },
};
export const Danger: Story = {
  args: {
    label: "danger button",
    loading: false,
    colorType: "danger",
    fistIconSrc: figmaIconA,
  },
};
export const Link: Story = {
  args: {
    label: "link button",
    loading: false,
    colorType: "link",
    fistIconSrc: figmaIconA,
  },
};
export const Subtle: Story = {
  args: {
    label: "subtle button",
    loading: false,
    colorType: "subtle",
    fistIconSrc: figmaIconA,
  },
};
export const SubtelLink: Story = {
  args: {
    label: "subtleLink button",
    loading: false,
    colorType: "subtleLink",
    fistIconSrc: figmaIconA,
  },
};
export const Disabled: Story = {
  args: {
    label: "disabled button",
    fistIconSrc: figmaIconA,
    disabled: true,
  },
};
export const More: Story = {
  args: {
    label: "more button",
    colorType: "base",
    fistIconSrc: figmaIconA,
    hasMore: true,
  },
};
export const Loading: Story = {
  args: {
    label: "loading button",
    colorType: "primary",
    loading: true,
  },
};

/** Every appearance × size (Figma: Base/Thirdy/Secondary/Primary/Warning/Danger/Link/Subtle/Subtle link). */
export const AllAppearances: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {(["sm", "md", "lg"] as const).map((size) => (
        <div key={size} style={{ display: "flex", gap: 8, flexWrap: "wrap", alignItems: "center" }}>
          {colors.map((colorType) => (
            <Button key={colorType} label={colorType} colorType={colorType} size={size} />
          ))}
          <Button label="disabled" colorType="primary" size={size} disabled />
          <Button label="loading" colorType="primary" size={size} loading />
          <Button label="icon only" colorType="primary" size={size} iconOnly fistIconSrc="/add.svg" />
        </div>
      ))}
    </div>
  ),
};

/** Figma: RTL (default) and LTR must mirror identically. */
export const RtlLtr: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 32 }}>
      <div dir="rtl" style={{ display: "flex", gap: 8 }}>
        <Button label="حذف" colorType="danger" fistIconSrc="/trash.svg" />
        <Button label="بیشتر" hasMore />
      </div>
      <div dir="ltr" style={{ display: "flex", gap: 8 }}>
        <Button label="Delete" colorType="danger" fistIconSrc="/trash.svg" />
        <Button label="More" hasMore />
      </div>
    </div>
  ),
};
