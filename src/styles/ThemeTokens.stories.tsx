import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React from "react";
import Button from "../components/Button/Button";
import Checkbox from "../components/Checkbox/Checkbox";
import Pagination from "../components/Pagination/Pagination";
import Toggle from "../components/Toggle/Toggle";

const meta: Meta = {
  title: "Foundation/Theme Tokens",
  parameters: {
    layout: "centered",
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

function ThemePreview({ dark = false }: { dark?: boolean }) {
  return (
    <div
      data-theme={dark ? "dark" : undefined}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        padding: "24px",
        background: "var(--sep-color-surface, #ffffff)",
        color: "var(--sep-color-text, #172b4d)",
        border: "1px solid var(--sep-color-border, #dfe1e6)",
      }}
    >
      <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
        <Button label="Primary" colorType="primary" />
        <Button label="Secondary" colorType="secondary" />
        <Button label="Danger" colorType="danger" />
        <Button label="Disabled" colorType="primary" disabled />
      </div>
      <Checkbox id={`theme-checkbox-${dark ? "dark" : "light"}`} label="Checked option" checked onChange={() => {}} />
      <Toggle status onChange={() => {}} />
      <Pagination
        currentPage={2}
        totalPage={5}
        direction="ltr"
        setPageNumber={() => {}}
        labels={{ pagination: "Pagination", prev: "Previous", next: "Next", page: "Page" }}
      />
    </div>
  );
}

export const Light: Story = {
  render: () => <ThemePreview />,
};

export const Dark: Story = {
  render: () => <ThemePreview dark />,
};
