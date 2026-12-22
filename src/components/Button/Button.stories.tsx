import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Button from "./Button";
import React from "react";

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

export const Base: Story = {
  args: {
    label: "base button",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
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
    lastIconSrc: "https://www.safirstores.com/assets/images/footer/product-authenticity.svg",
  },
};
export const Secondary: Story = {
  args: {
    label: "secondary button",
    type: "button",
    colorType: "secondary",
    loading: false,
    lastIconSrc: "https://www.safirstores.com/assets/images/footer/product-authenticity.svg",
  },
};
export const Warning: Story = {
  args: {
    label: "warning button",
    loading: false,
    colorType: "warning",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
  },
};
export const Danger: Story = {
  args: {
    label: "danger button",
    loading: false,
    colorType: "danger",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
  },
};
export const Link: Story = {
  args: {
    label: "link button",
    loading: false,
    colorType: "link",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
  },
};
export const Subtle: Story = {
  args: {
    label: "subtle button",
    loading: false,
    colorType: "subtle",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
  },
};
export const SubtelLink: Story = {
  args: {
    label: "subtleLink button",
    loading: false,
    colorType: "subtleLink",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
  },
};
export const Disabled: Story = {
  args: {
    label: "disabled button",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
    disabled: true,
  },
};
export const More: Story = {
  args: {
    label: "more button",
    colorType: "base",
    fistIconSrc: "https://www.svgrepo.com/show/532036/cloud-rain-alt.svg",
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
