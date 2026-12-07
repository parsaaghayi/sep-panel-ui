import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import Tabs from "./Tabs";

const meta: Meta<typeof Tabs> = {
  title: "Components/Tabs",
  component: Tabs,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    direction: { control: { type: "radio" }, options: ["rtl", "ltr"] },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const basic: Story = {
  args: {
    tabTitles: ["تب یک", "تب دو", "تب سه"],
    selectedTab: 0,
    setSelectedTab: () => console.log("tab click"),
  },
};

export const withPanels: Story = {
  render: () => {
    const [selectedTab, setSelectedTab] = useState(0);
    return (
      <div style={{ width: "500px" }}>
        <Tabs
          tabTitles={["عمومی", "جزئیات", "تنظیمات"]}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          panels={[
            <p key="general">محتوای تب عمومی</p>,
            <p key="details">محتوای تب جزئیات</p>,
            <p key="settings">محتوای تب تنظیمات</p>,
          ]}
        />
      </div>
    );
  },
};

export const English: Story = {
  render: () => {
    const [selectedTab, setSelectedTab] = useState(0);
    return (
      <div style={{ width: "500px" }}>
        <Tabs
          direction="ltr"
          ariaLabel="Sections"
          tabTitles={["General", "Details", "Settings"]}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          panels={[
            <p key="general">General content</p>,
            <p key="details">Details content</p>,
            <p key="settings">Settings content</p>,
          ]}
        />
      </div>
    );
  },
};

export const disabledTab: Story = {
  render: () => {
    const [selectedTab, setSelectedTab] = useState(0);
    return (
      <div style={{ width: "500px" }}>
        <Tabs
          tabTitles={["عمومی", "جزئیات (غیرفعال)", "تنظیمات"]}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
          disabledTabs={[1]}
        />
      </div>
    );
  },
};

export const lastTabSelected: Story = {
  render: () => {
    const [selectedTab, setSelectedTab] = useState(3);
    return (
      <div style={{ width: "500px" }}>
        <Tabs
          tabTitles={["عمومی", "جزئیات", "تنظیمات", "پیشرفته"]}
          selectedTab={selectedTab}
          setSelectedTab={setSelectedTab}
        />
      </div>
    );
  },
};

export const loading: Story = {
  args: {
    tabTitles: [],
    selectedTab: 0,
    setSelectedTab: () => {},
    loading: true,
    loadingText: "در حال دریافت تب‌ها...",
  },
};

export const errorWithRetry: Story = {
  args: {
    tabTitles: [],
    selectedTab: 0,
    setSelectedTab: () => {},
    errorMessage: "دریافت تب‌ها ناموفق بود.",
    onRetry: () => alert("retry"),
  },
};

export const empty: Story = {
  args: {
    tabTitles: [],
    selectedTab: 0,
    setSelectedTab: () => {},
    emptyText: "تبی برای نمایش وجود ندارد.",
  },
};
