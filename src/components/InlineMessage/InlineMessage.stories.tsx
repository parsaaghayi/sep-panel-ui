import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import InlineMessage, { type InlineMessageKind } from "./InlineMessage";

const meta: Meta<typeof InlineMessage> = {
  title: "Components/InlineMessage",
  component: InlineMessage,
  args: { title: "More information", children: "Details about these changes." },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof meta>;

const examples: [InlineMessageKind, string, string][] = [
  ["info", "Information", "اطلاعات"],
  ["confirmation", "Confirmed", "تأیید شد"],
  ["error", "Error", "خطا"],
  ["warning", "Warning", "هشدار"],
  ["connectivity", "Offline", "آفلاین"],
];

export const Variants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["rtl", "ltr"] as const).map((direction) => (
        <section key={direction} dir={direction} style={{ display: "grid", gap: 8 }}>
          {examples.map(([kind, en, fa]) => (
            <div key={kind}>
              <InlineMessage
                kind={kind}
                title={direction === "rtl" ? fa : en}
                description={direction === "rtl" ? "جزئیات بیشتر" : "More details"}
              >
                {direction === "rtl"
                  ? "اطلاعات مربوط به این پیام"
                  : "Information about this message"}
              </InlineMessage>
            </div>
          ))}
        </section>
      ))}
    </div>
  ),
};

export const Portalled: Story = { args: { portal: true, defaultOpen: true } };
