import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import DropDownMenu from "./DropDownMenu";
import DropDownMenuItems, { type DropDownMenuItemsPropsType } from "./DropDownMenuItems";

const meta: Meta = { title: "Components/DropDownMenu/Patterns" };
export default meta;
type Story = StoryObj<typeof meta>;

function Menu({
  trigger,
  direction,
  props,
}: {
  trigger: string;
  direction: "rtl" | "ltr";
  props: DropDownMenuItemsPropsType;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div dir={direction}>
      <DropDownMenu
        label={trigger}
        openningDirection="end"
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        portal={props.kind === "export"}
      >
        <DropDownMenuItems {...props} />
      </DropDownMenu>
    </div>
  );
}

export const CheckboxRadioAndExport: Story = {
  render: () => {
    const [columns, setColumns] = useState(["name"]);
    const [order, setOrder] = useState<string | null>("newest");
    const [format, setFormat] = useState("");
    return (
      <div style={{ display: "grid", gap: 30 }}>
        {(["rtl", "ltr"] as const).map((direction) => {
          const rtl = direction === "rtl";
          return (
            <div
              key={direction}
              dir={direction}
              style={{ display: "flex", flexWrap: "wrap", gap: 8 }}
            >
              <Menu
                trigger={rtl ? "ستون‌ها" : "Columns"}
                direction={direction}
                props={{
                  kind: "checkbox",
                  label: rtl ? "انتخاب ستون" : "Visible columns",
                  value: columns,
                  onChange: setColumns,
                  items: [
                    { value: "name", label: rtl ? "نام" : "Name" },
                    { value: "date", label: rtl ? "تاریخ" : "Date" },
                  ],
                }}
              />
              <Menu
                trigger={rtl ? "ترتیب" : "Sort order"}
                direction={direction}
                props={{
                  kind: "radio",
                  label: rtl ? "مرتب‌سازی" : "Sort order",
                  value: order,
                  onChange: setOrder,
                  items: [
                    { value: "newest", label: rtl ? "جدیدترین" : "Newest" },
                    { value: "oldest", label: rtl ? "قدیمی‌ترین" : "Oldest" },
                  ],
                }}
              />
              <Menu
                trigger={rtl ? "خروجی" : "Export"}
                direction={direction}
                props={{
                  kind: "export",
                  onSelect: setFormat,
                  items: [
                    { value: "CSV", label: "CSV" },
                    { value: "PDF", label: "PDF" },
                  ],
                }}
              />
            </div>
          );
        })}
        <output>{format && `Selected format: ${format}`}</output>
      </div>
    );
  },
};
