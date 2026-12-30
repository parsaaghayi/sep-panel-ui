import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Breadcrumb from "./Breadcrumb";
import Icon from "../Icon/Icon";

const meta: Meta<typeof Breadcrumb> = {
  title: "Components/Breadcrumb",
  component: Breadcrumb,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Basic: Story = {
  render: () => <Breadcrumb titles={["خانه", "محصولات", "دسته‌بندی"]} />,
};

export const WithLinks: Story = {
  render: () => (
    <Breadcrumb
      titles={[
        "خانه",
        <a href="#" key="products">محصولات</a>,
        <a href="#" key="category">دسته‌بندی</a>,
        "جزئیات",
      ]}
    />
  ),
};

export const WithIcons: Story = {
  render: () => (
    <Breadcrumb
      items={Array.from({ length: 3 }, () => ({
        label: "عنوان نوشته",
        icon: <Icon name="breadcrumb-bug" size={16} />,
        iconBackground: "transparent",
        trailingIcon: <Icon name="breadcrumb-task" size={16} />,
      }))}
    />
  ),
};

export const SingleItem: Story = {
  render: () => <Breadcrumb titles={["صفحه اصلی"]} />,
};

export const ManyItems: Story = {
  render: () => (
    <Breadcrumb
      titles={["خانه", "فروشگاه", "موبایل", "گوشی", "سامسونگ", "Galaxy S24"]}
    />
  ),
};

export const CustomClass: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <Breadcrumb titles={["خانه", "محصولات"]} className="custom-extra-class" />
      <p style={{ fontSize: "12px", color: "#666" }}>className اضافی به container اضافه می‌شود</p>
    </div>
  ),
};