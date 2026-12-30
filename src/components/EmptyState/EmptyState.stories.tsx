import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import EmptyState from "./EmptyState";
import Button from "../Button/Button";
import { figmaIcons, type IconName } from "../Icon/icons";

const meta: Meta<typeof EmptyState> = {
  title: "Components/EmptyState",
  component: EmptyState,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

const artwork = [
  { name: "empty-state-new-file", width: 225, height: 180 },
  { name: "empty-state-save-code", width: 206, height: 192 },
  { name: "empty-state-code-inspect", width: 249, height: 211 },
  { name: "empty-state-design", width: 300, height: 270 },
  { name: "empty-state-empty-doc", width: 206, height: 152 },
] as const satisfies readonly { name: IconName; width: number; height: number }[];

function renderArtwork({ name, width, height }: (typeof artwork)[number]) {
  return (
    <img src={figmaIcons[name]} alt="" width={width} height={height} style={{ maxWidth: "100%" }} />
  );
}

export const Default: Story = {
  args: {
    illustration: renderArtwork(artwork[0]),
    title: "چیزی اینجا نیست",
    description: "وقتی آیتمی وجود داشته باشد اینجا نمایش داده می‌شود.",
    action: <Button label="ایجاد آیتم اول" colorType="primary" />,
  },
};

export const FigmaArtwork: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))",
      }}
    >
      {artwork.map((image) => (
        <EmptyState
          key={image.name}
          illustration={renderArtwork(image)}
          title={<bdi>{image.name}</bdi>}
        />
      ))}
    </div>
  ),
};

export const FigmaVariants: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      {([
        ["Primary", artwork[0], <Button label="عنوان" colorType="primary" />],
        ["Primary & Default", artwork[1], <><Button label="عنوان" colorType="primary" /><Button label="عنوان" colorType="base" /></>],
        ["Link", artwork[2], <Button label="عنوان" colorType="link" />],
        ["Type4", artwork[3], <Button label="عنوان" colorType="primary" />],
        ["Type5", artwork[4], null],
      ] as const).map(([name, image, action]) => (
        <section key={name} aria-label={name} style={{ inlineSize: "min(100%, 800px)", minBlockSize: "600px", display: "grid", placeItems: "center", border: "1px solid var(--sep-color-border, #dfe1e6)" }}>
          <EmptyState
            illustration={renderArtwork(image)}
            title="عنوان وضعیت خالی"
            description="اینجا هنوز آیتمی وجود ندارد. برای شروع یک آیتم جدید ایجاد کنید."
            action={action}
          />
        </section>
      ))}
    </div>
  ),
};

export const TextOnly: Story = {
  args: {
    title: "نتیجه‌ای یافت نشد",
    description: "عبارت دیگری را امتحان کنید یا فیلترها را تغییر دهید.",
  },
};
