import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import catalog from "../../images/figma-icons/catalog.json";
import Icon from "./Icon";
import { figmaIcons, iconNames, type IconName } from "./icons";

const meta: Meta<typeof Icon> = {
  title: "Components/Icon",
  component: Icon,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    name: {
      control: "select",
      options: iconNames,
      description: "نام آیکون در کاتالوگ Figma",
    },
    size: { control: "number", description: "اندازهٔ رندر به پیکسل" },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

function IconGallery() {
  const [query, setQuery] = useState("");
  const [showComposite, setShowComposite] = useState(false);
  const term = query.trim().toLowerCase();
  const sections = catalog.sections.map(({ name, icons }) => ({
    name,
    icons: icons.filter(
      (icon) =>
        (showComposite || !("composite" in icon && icon.composite)) &&
        `${name} ${icon.name} ${icon.label} ${icon.nodeId}`.toLowerCase().includes(term),
    ),
  }));
  const count = sections.reduce((total, section) => total + section.icons.length, 0);

  return (
    <div>
      <h1>Figma icon catalog</h1>
      <label style={{ display: "grid", maxWidth: "24rem", gap: 4 }}>
        Search by name, group, or Figma node ID
        <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
      </label>
      <label>
        <input
          type="checkbox"
          checked={showComposite}
          onChange={(event) => setShowComposite(event.target.checked)}
        />{" "}
        Include legacy icon sheets
      </label>
      <p role="status">
        {count} {count === 1 ? "asset" : "assets"}
      </p>
      {sections
        .filter(({ icons }) => icons.length > 0)
        .map(({ name, icons }) => (
          <section key={name}>
            <h2>
              {name} ({icons.length})
            </h2>
            <ul
              role="list"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 10rem), 1fr))",
                padding: 0,
                listStyle: "none",
                gap: 16,
              }}
            >
              {icons.map((icon) => (
                <li
                  key={icon.nodeId}
                  style={{
                    display: "grid",
                    justifyItems: "center",
                    alignContent: "start",
                    textAlign: "center",
                    overflowWrap: "anywhere",
                    gap: 6,
                  }}
                >
                  <img
                    src={figmaIcons[icon.name as IconName]}
                    alt=""
                    width={icon.width}
                    height={icon.height}
                    loading="lazy"
                    style={{ maxWidth: "100%", height: "auto" }}
                  />
                  <code>
                    <bdi>{icon.name}</bdi>
                  </code>
                  <small>
                    <bdi>
                      {icon.label} · {icon.width} × {icon.height}
                    </bdi>
                  </small>
                </li>
              ))}
            </ul>
          </section>
        ))}
    </div>
  );
}

export const Gallery: Story = {
  render: () => <IconGallery />,
};

export const Sizes: Story = {
  render: () => (
    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
      <Icon name="add-item" size={16} />
      <Icon name="add-item" size={20} />
      <Icon name="add-item" size={24} />
      <Icon name="add-item" size={32} />
      <Icon name="magnifier" size={24} title="جستجو" />
    </div>
  ),
};

export const Default: Story = {
  args: { name: "add-item", size: 24 },
};
