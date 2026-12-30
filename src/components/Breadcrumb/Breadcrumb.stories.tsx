import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Breadcrumb from "./Breadcrumb";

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

const PersonGlyph = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <circle cx="12" cy="8" r="4" />
    <path d="M12 13c-4 0-7 2.4-7 6v1.5h14V19c0-3.6-3-6-7-6Z" />
  </svg>
);

/** Figma: items with leading colored icon tiles. */
export const WithIcons: Story = {
  render: () => (
    <Breadcrumb
      items={[
        { label: "خانه", icon: <PersonGlyph /> },
        { label: "محصولات", icon: <PersonGlyph />, iconBackground: "#ff5630" },
        { label: "دسته‌بندی", icon: <PersonGlyph />, iconBackground: "#00875a" },
        { label: "جزئیات" },
      ]}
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