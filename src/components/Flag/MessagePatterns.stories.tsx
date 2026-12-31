import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Flag from "./Flag";
import SectionMessage from "../SectionMessage";

const meta: Meta = { title: "Components/Message Patterns" };
export default meta;
type Story = StoryObj<typeof meta>;

export const ExpandableFlagAndChangeMessage: Story = {
  render: () => (
    <div style={{ display: "grid", maxWidth: 520, gap: 20 }}>
      {(["rtl", "ltr"] as const).map((direction) => {
        const rtl = direction === "rtl";
        return (
          <div dir={direction} key={direction} style={{ display: "grid", gap: 8 }}>
            <Flag
              expandable
              defaultExpanded={!rtl}
              closable
              kind="success"
              title={rtl ? "گزارش آماده است" : "Report ready"}
              description={
                rtl
                  ? "گزارش در بخش دانلودها در دسترس است."
                  : "The report is available under Downloads."
              }
              expandLabel={rtl ? "نمایش جزئیات" : "Show details"}
              collapseLabel={rtl ? "پنهان کردن جزئیات" : "Hide details"}
              closeLabel={rtl ? "بستن" : "Dismiss"}
              action={<a href="#downloads">{rtl ? "دانلودها" : "Downloads"}</a>}
            />
            <SectionMessage
              kind="change"
              title={rtl ? "تغییر در گزارش‌ها" : "Changes to reports"}
              description={
                rtl ? "قالب گزارش‌ها به‌روز شده است." : "The report format has been updated."
              }
            />
          </div>
        );
      })}
    </div>
  ),
};
