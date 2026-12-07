import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import RadioGroup, { type RadioOptionType } from "./RadioGroup";

const options: RadioOptionType[] = [
  { label: "label 1", value: "label1", id: "label1" },
  { label: "label 2", value: "label2", id: "label2", disabled: true },
  { label: "label 3", value: 3, id: "label3" },
];

const renderGroup = (props: Partial<React.ComponentProps<typeof RadioGroup>> = {}) => {
  const onChange = jest.fn();
  const view = render(
    <RadioGroup
      title="test radio group"
      options={options}
      selectedOptionValue="label1"
      name="test"
      required
      flexDirection="column"
      onChange={onChange}
      {...props}
    />,
  );
  return { onChange, ...view };
};

describe("RadioGroup", () => {
  test("exposes a named radiogroup with the selected value", () => {
    renderGroup();
    const group = screen.getByRole("radiogroup", { name: "test radio group" });
    expect(group).toHaveAttribute("aria-required", "true");

    expect(screen.getByRole("radio", { name: "label 1" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "label 2" })).toBeDisabled();
    expect(screen.getByRole("radio", { name: "label 3" })).not.toBeChecked();
  });

  test("calls onChange when a radio is selected", () => {
    const { onChange } = renderGroup();
    fireEvent.click(screen.getByRole("radio", { name: "label 3" }));
    expect(onChange).toHaveBeenCalledWith(3);
  });

  test("follows changes to the controlled value", () => {
    const { rerender } = renderGroup();
    rerender(
      <RadioGroup
        title="test radio group"
        options={options}
        selectedOptionValue={3}
        name="test"
        flexDirection="column"
        onChange={() => {}}
      />,
    );
    expect(screen.getByRole("radio", { name: "label 3" })).toBeChecked();
  });

  test("disables every option when the group is disabled", () => {
    renderGroup({ disabled: true });
    screen.getAllByRole("radio").forEach((radio) => {
      expect(radio).toBeDisabled();
    });
  });

  test("renders loading, error and empty states instead of options", () => {
    const { unmount } = renderGroup({ loading: true, loadingText: "Loading choices" });
    expect(screen.getByText("Loading choices")).toBeInTheDocument();
    expect(screen.queryByRole("radio")).not.toBeInTheDocument();
    expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-busy", "true");
    unmount();

    const withError = renderGroup({ errorMessage: "Could not load" });
    expect(screen.getByRole("alert")).toHaveTextContent("Could not load");
    expect(screen.getByRole("radiogroup")).toHaveAttribute("aria-invalid", "true");
    withError.unmount();

    renderGroup({ options: [], emptyText: "No options" });
    expect(screen.getByText("No options")).toBeInTheDocument();
  });

  test("keeps external aria-describedby alongside the status", () => {
    render(
      <div>
        <span id="external-hint">hint</span>
        <RadioGroup
          title="group"
          options={options}
          selectedOptionValue="label1"
          name="test"
          flexDirection="column"
          onChange={() => {}}
          aria-describedby="external-hint"
          errorMessage="Broken"
        />
      </div>,
    );
    const group = screen.getByRole("radiogroup");
    expect(group.getAttribute("aria-describedby")).toMatch(/external-hint/);
    expect(group.getAttribute("aria-describedby")).toMatch(/-status$/);
  });
});
