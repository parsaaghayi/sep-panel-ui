import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Avatar from "../Avatar/Avatar";
import Banner from "../Banner/Banner";
import Breadcrumb from "../Breadcrumb/Breadcrumb";
import Checkbox from "../Checkbox/Checkbox";
import Flag from "../Flag/Flag";
import Icon from "./Icon";

const meta = {
  title: "Components/Icon Overrides",
  parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

export const DefaultHiddenAndCustom: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "24px" }}>
      {(["rtl", "ltr"] as const).map((direction) => (
        <section key={direction} dir={direction} aria-label={direction.toUpperCase()}>
          <h2>{direction.toUpperCase()}</h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 16rem), 1fr))", gap: "16px" }}>
            {(["default", "hidden", "custom"] as const).map((mode) => {
              const icon = mode === "default" ? undefined : mode === "hidden" ? null : <Icon name="star-alternate" size={16} />;
              const closeIcon = mode === "custom" ? <Icon name="flag-close" size={16} /> : icon;
              const mark = mode === "custom" ? <Icon name="plus-minus-plus" size={12} /> : icon;
              return (
                <section key={mode} aria-label={mode} style={{ display: "grid", alignContent: "start", gap: "12px" }}>
                  <h3>{mode}</h3>
                  <Banner kind="warning" icon={icon} closeIcon={closeIcon} closable>هشدار</Banner>
                  <Flag kind="success" icon={icon} closeIcon={closeIcon} title="پیام" closable />
                  <Checkbox id={`${direction}-${mode}-checked`} label="انتخاب شده" checked checkedIcon={mark} onChange={() => {}} />
                  <Checkbox id={`${direction}-${mode}-mixed`} label="انتخاب جزئی" checked={false} indeterminate indeterminateIcon={mark} onChange={() => {}} />
                  <Avatar alt="Avatar" status="busy" statusIcon={icon} fallbackIcon={icon} />
                  <Breadcrumb items={[
                    { label: "عنوان نوشته", icon: mode === "default" ? <Icon name="breadcrumb-bug" size={16} /> : icon, iconBackground: "transparent" },
                    { label: "جزئیات", trailingIcon: mode === "default" ? <Icon name="breadcrumb-task" size={16} /> : icon },
                  ]} />
                </section>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  ),
};
