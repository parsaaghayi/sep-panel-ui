import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Spotlight from "./Spotlight";

const meta: Meta<typeof Spotlight> = {
  title: "Components/Spotlight",
  component: Spotlight,
  args: { trigger: "Show tips", steps: [{ title: "Welcome", description: "See what’s new." }] },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Directions: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 16, minHeight: 340 }}>
      <div dir="rtl">
        <Spotlight
          trigger="راهنمای گزارش‌ها"
          defaultOpen
          steps={[
            { title: "گزارش‌ها", description: "اینجا می‌توانید گزارش‌ها را مشاهده کنید." },
            { title: "فیلترها", description: "گزارش را بر اساس تاریخ فیلتر کنید." },
          ]}
        />
      </div>
      <div style={{ gridRow: 1 }}>
        <Spotlight
          trigger="Report tips"
          dialogLabel="Report tips"
          portal
          nextLabel="Next"
          backLabel="Back"
          finishLabel="Done"
          skipLabel="Skip"
          steps={[
            { title: "Reports", description: "Find your reports here." },
            { title: "Filters", description: "Filter reports by date." },
          ]}
        />
      </div>
    </div>
  ),
};
