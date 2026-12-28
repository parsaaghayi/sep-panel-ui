import React from "react";
import { render, fireEvent, screen, within } from "@testing-library/react";
import "@testing-library/jest-dom";
import MultiSelect from "./MultiSelect";
import type { SelectOptionType } from "../SelectInput/SelectInput";

const menuItems = [
  { label: "Admin", value: "admin" },
  { label: "Editor", value: "editor" },
  { label: "Viewer", value: "viewer" },
];

function Harness(props: Partial<React.ComponentProps<typeof MultiSelect>>) {
  const [selected, setSelected] = React.useState<SelectOptionType[]>([]);
  return (
    <MultiSelect
      id="roles"
      label="Roles"
      placeHolder="Select roles"
      menuItems={menuItems}
      selectedOptions={selected}
      setSelectedOptions={setSelected}
      onChange={() => {}}
      {...props}
    />
  );
}

const chipLabels = () =>
  Array.from(document.querySelectorAll(".multiSelect-chip-label")).map((el) => el.textContent);

describe("MultiSelect", () => {
  test("shows placeholder when empty; aria-haspopup and multiselectable listbox", () => {
    render(<Harness />);
    expect(screen.getByText("Select roles")).toBeInTheDocument();
    const combobox = screen.getByRole("combobox");
    expect(combobox).toHaveAttribute("aria-haspopup", "listbox");
    fireEvent.click(combobox);
    const listbox = screen.getByRole("listbox");
    expect(listbox).toHaveAttribute("aria-multiselectable", "true");
    expect(combobox).toHaveAttribute("aria-expanded", "true");
  });

  test("selecting options renders chips and keeps the dropdown open", () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("option", { name: /Admin/ }));
    expect(chipLabels()).toContain("Admin");
    // still open after selection (multi-select)
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(screen.getByRole("option", { name: /Admin/ })).toHaveAttribute("aria-selected", "true");

    fireEvent.click(screen.getByRole("option", { name: /Viewer/ }));
    expect(chipLabels()).toContain("Viewer");
  });

  test("chip remove button removes only that option", () => {
    const onChange = jest.fn();
    render(
      <MultiSelect
        id="roles-remove"
        label="Roles"
        placeHolder="Select roles"
        menuItems={menuItems}
        selectedOptions={[
          { label: "Admin", value: "admin" },
          { label: "Editor", value: "editor" },
        ]}
        setSelectedOptions={() => {}}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: /Admin/ }));
    expect(onChange).toHaveBeenCalledWith([{ label: "Editor", value: "editor" }]);
  });

  test("checkbox inside option toggles selection exactly once", () => {
    const onChange = jest.fn();
    render(
      <MultiSelect
        id="roles-check"
        label="Roles"
        placeHolder="Select roles"
        menuItems={menuItems}
        selectedOptions={[]}
        setSelectedOptions={() => {}}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole("combobox"));
    const option = screen.getByRole("option", { name: /Editor/ });
    const checkbox = within(option).getByRole("checkbox");
    fireEvent.click(checkbox);
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange).toHaveBeenCalledWith([{ label: "Editor", value: "editor" }]);
  });

  test("grouped options render headers and are selectable", () => {
    render(
      <Harness
        menuItems={[
          { label: "Internal", options: [{ label: "Admin", value: "admin" }] },
          { label: "External", options: [{ label: "Guest", value: "guest" }] },
        ]}
      />,
    );
    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.getByText("Internal")).toBeInTheDocument();
    expect(screen.getByText("External")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("option", { name: /Guest/ }));
    expect(chipLabels()).toContain("Guest");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  test("Escape and outside click close the dropdown", () => {
    render(<Harness />);
    const combobox = screen.getByRole("combobox");
    combobox.focus();
    fireEvent.click(combobox);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.keyDown(combobox, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    fireEvent.click(combobox);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  test("keyboard: ArrowDown + Enter toggles highlighted option without closing", () => {
    render(<Harness />);
    const combobox = screen.getByRole("combobox");
    combobox.focus();
    fireEvent.keyDown(combobox, { key: "ArrowDown" });
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(chipLabels()).toContain("Admin");
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.keyDown(combobox, { key: "ArrowDown" });
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(chipLabels()).toContain("Editor");
  });

  test("required marker and decoupled directions (ltr value, rtl placeholder)", () => {
    render(
      <Harness required valueDirection="ltr" placeholderDirection="rtl" />,
    );
    expect(screen.getByText("*")).toBeInTheDocument();
    const combobox = screen.getByRole("combobox");
    expect(combobox).toHaveAttribute("dir", "ltr");
    const placeholder = screen.getByText("Select roles");
    expect(placeholder).toHaveAttribute("dir", "rtl");
    expect(combobox.closest(".multiSelect-container")!.className).toContain(
      "multiSelect-placeholder-rtl",
    );
  });

  test("RTL container direction propagates to chips and placeholder", () => {
    render(<Harness direction="rtl" />);
    expect(screen.getByRole("combobox").closest(".multiSelect-container")).toHaveAttribute(
      "data-value-direction",
      "rtl",
    );
  });

  test("disabled blocks opening and chip removal", () => {
    const onChange = jest.fn();
    render(
      <MultiSelect
        id="roles-disabled"
        label="Roles"
        placeHolder="Select roles"
        menuItems={menuItems}
        selectedOptions={[{ label: "Admin", value: "admin" }]}
        setSelectedOptions={() => {}}
        onChange={onChange}
        disabled
      />,
    );
    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Admin/ }));
    expect(onChange).not.toHaveBeenCalled();
  });

  test("loading blocks selection", () => {
    render(<Harness loading />);
    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
    expect(screen.getAllByText(/در حال بارگذاری/).length).toBeGreaterThan(0);
  });
});
