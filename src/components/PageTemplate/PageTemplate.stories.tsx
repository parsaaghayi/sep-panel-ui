import React from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import PageTemplate from "./PageTemplate";
import Navigation from "../Navigation";

const meta: Meta<typeof PageTemplate> = {
  title: "Components/PageTemplate",
  component: PageTemplate,
};
export default meta;
type Story = StoryObj<typeof meta>;

export const GlobalAndProductNavigation: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["rtl", "ltr"] as const).map((direction) => {
        const rtl = direction === "rtl";
        return (
          <div key={direction} style={{ height: 265, border: "1px solid #dfe1e6" }}>
            <PageTemplate
              direction={direction}
              navigationMode="collapsible"
              defaultNavigationCollapsed={!rtl}
              expandNavigationLabel={rtl ? "باز کردن ناوبری" : "Expand navigation"}
              collapseNavigationLabel={rtl ? "بستن ناوبری" : "Collapse navigation"}
              globalNavigation={
                <Navigation
                  variant="global"
                  aria-label={rtl ? "ناوبری اصلی" : "Global navigation"}
                  brand="SEP"
                  items={[{ label: rtl ? "محصولات" : "Products", href: "#products" }]}
                  actions={<button type="button">{rtl ? "حساب" : "Account"}</button>}
                />
              }
              productNavigation={
                <Navigation
                  variant="product"
                  aria-label={rtl ? "ناوبری محصول" : "Product navigation"}
                  items={[
                    { label: rtl ? "نمای کلی" : "Overview", href: "#overview", current: true },
                    { label: rtl ? "گزارش‌ها" : "Reports", href: "#reports" },
                  ]}
                />
              }
              header={<h2 style={{ marginInline: 16 }}>{rtl ? "نمای کلی" : "Overview"}</h2>}
              footer={<button type="button">{rtl ? "ذخیره" : "Save"}</button>}
            >
              <div style={{ paddingInline: 16, minHeight: 160 }}>
                {rtl ? "محتوای صفحه" : "Page contents"}
              </div>
            </PageTemplate>
          </div>
        );
      })}
    </div>
  ),
};
