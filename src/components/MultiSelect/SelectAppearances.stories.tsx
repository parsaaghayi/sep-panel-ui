import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import SelectInput, { type SelectOptionType } from "../SelectInput/SelectInput";
import MultiSelect from "./MultiSelect";

const meta: Meta = { title: "Components/Select Appearances" };
export default meta;
type Story = StoryObj<typeof meta>;

function Fields({
  direction,
  spacing,
  appearance,
  chipCount = 1,
}: {
  direction: "rtl" | "ltr";
  spacing: "default" | "compact";
  appearance: "default" | "subtle";
  chipCount?: number;
}) {
  const rtl = direction === "rtl";
  const options = [
    { value: "new", label: rtl ? "جدید" : "New" },
    { value: "review", label: rtl ? "در انتظار بررسی" : "In review" },
    { value: "approved", label: rtl ? "تأیید شده" : "Approved" },
  ];
  const [selected, setSelected] = useState<SelectOptionType | null>(null);
  const [multi, setMulti] = useState<SelectOptionType[]>(options.slice(0, chipCount));
  return (
    <div dir={direction} style={{ display: "grid", gap: 8 }}>
      <SelectInput
        direction={direction}
        spacing={spacing}
        appearance={appearance}
        menuItems={options}
        label={rtl ? "وضعیت" : "Status"}
        placeHolder={rtl ? "انتخاب کنید" : "Choose"}
        selectedOption={selected}
        setSelectedOption={setSelected}
        onChange={setSelected}
      />
      <MultiSelect
        direction={direction}
        spacing={spacing}
        appearance={appearance}
        menuItems={options}
        label={rtl ? "وضعیت‌ها" : "Statuses"}
        placeHolder={rtl ? "انتخاب کنید" : "Choose"}
        selectedOptions={multi}
        setSelectedOptions={setMulti}
        onChange={setMulti}
      />
    </div>
  );
}

export const CompactSubtleAndDefault: Story = {
  render: () => (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
        gap: 24,
        maxWidth: 700,
      }}
    >
      <Fields direction="rtl" spacing="compact" appearance="subtle" />
      <Fields direction="ltr" spacing="compact" appearance="subtle" />
      <Fields direction="rtl" spacing="default" appearance="default" />
      <Fields direction="ltr" spacing="default" appearance="default" />
      <div style={{ maxWidth: 175 }}>
        <Fields direction="rtl" spacing="default" appearance="default" chipCount={3} />
      </div>
      <div style={{ maxWidth: 175 }}>
        <Fields direction="ltr" spacing="default" appearance="default" chipCount={3} />
      </div>
    </div>
  ),
};
