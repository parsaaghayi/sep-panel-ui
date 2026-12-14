import assert from "node:assert/strict";
import React from "react";
import { renderToString } from "react-dom/server";

assert.equal(typeof globalThis.window, "undefined", "SSR smoke must not provide window");
assert.equal(typeof globalThis.document, "undefined", "SSR smoke must not provide document");

const lib = await import("@parsaaghayi/sep-panel-ui");
const {
  Button,
  Checkbox,
  DatePicker,
  DropDownMenu,
  Pagination,
  SelectInput,
  Tabs,
  TextField,
} = lib;

const noop = () => {};
const tree = React.createElement(
  "main",
  null,
  React.createElement(Button, { label: "SSR button", colorType: "primary" }),
  React.createElement(Checkbox, { id: "ssr-checkbox", label: "SSR checkbox", checked: true, onChange: noop }),
  React.createElement(TextField, {
    id: "ssr-text",
    type: "text",
    label: "SSR text",
    value: "",
    onChange: noop,
  }),
  React.createElement(SelectInput, {
    label: "SSR select",
    placeHolder: "Choose",
    menuItems: [{ label: "One", value: 1 }],
    selectedOption: null,
    setSelectedOption: noop,
    onChange: noop,
    labels: { loading: "Loading", retry: "Try again" },
  }),
  React.createElement(Pagination, {
    currentPage: 2,
    totalPage: 5,
    direction: "ltr",
    setPageNumber: noop,
    labels: { pagination: "Pagination", prev: "Previous", next: "Next", page: "Page" },
  }),
  React.createElement(DropDownMenu, {
    label: "SSR menu",
    isOpen: false,
    setIsOpen: noop,
    openningDirection: "end",
  }, React.createElement("span", null, "Menu item")),
  React.createElement(Tabs, {
    tabTitles: ["First", "Second"],
    selectedTab: 0,
    setSelectedTab: noop,
    ariaLabel: "SSR tabs",
  }),
  React.createElement(DatePicker, {
    id: "ssr-date",
    label: "SSR date",
    value: null,
    onChange: noop,
    calendar: "gregorian",
    locale: "en",
    direction: "ltr",
  }),
);

const html = renderToString(tree);

for (const expected of ["SSR button", "SSR checkbox", "SSR text", "SSR select", "Page 2", "SSR menu", "First", "SSR date"]) {
  assert.ok(html.includes(expected), `SSR output should include "${expected}"`);
}

console.log("SSR smoke passed: package imports and renders representative components without a DOM.");
