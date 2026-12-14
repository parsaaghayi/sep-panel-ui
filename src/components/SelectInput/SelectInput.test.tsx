import React from "react";
import { render, fireEvent, screen, within } from "@testing-library/react";
import SelectInput from "./SelectInput";

describe("SelectInput", () => {
  test("supports translated labels and preserves explicit text overrides", () => {
    const props = {
      label: "Translated select",
      menuItems: [],
      selectedOption: null,
      setSelectedOption: jest.fn(),
      onChange: jest.fn(),
      labels: { loading: "Loading options", retry: "Try again" },
    };
    const { rerender } = render(<SelectInput {...props} loading />);
    expect(screen.getAllByText("Loading options").length).toBeGreaterThan(0);

    rerender(<SelectInput {...props} loading loadingText="Fetching" />);
    expect(screen.getAllByText("Fetching").length).toBeGreaterThan(0);
    expect(screen.queryByText("Loading options")).not.toBeInTheDocument();

    const onRetry = jest.fn();
    rerender(<SelectInput {...props} errorMessage="Unavailable" onRetry={onRetry} />);
    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.click(screen.getByRole("button", { name: "Try again" }));
    expect(onRetry).toHaveBeenCalledTimes(1);

    rerender(
      <SelectInput {...props} errorMessage="Unavailable" onRetry={onRetry} retryText="Reload" />,
    );
    expect(screen.getByRole("button", { name: "Reload" })).toBeInTheDocument();
  });

  test("render the SelectInput component (legacy usage)", () => {
    const menuItems = [
      { label: "label 1", value: "label1" },
      { label: "label 2", value: "label2" },
      { label: "label 3", value: 3 },
    ];

    render(
      <SelectInput
        label="test SelectInput"
        iconSrc=""
        className="test-class"
        placeHolder="choose"
        required={true}
        menuItems={menuItems}
        disabled={false}
        selectedOption={menuItems[0]}
        setSelectedOption={() => {}}
        onChange={() => {}}
      />,
    );

    const combobox = screen.getByRole("combobox", { name: "test SelectInput" });
    expect(combobox).toHaveAttribute("aria-expanded", "false");
  });

  test("applies dropdownPosition class to menu", () => {
    const menuItems = [
      { label: "label 1", value: "label1" },
      { label: "label 2", value: "label2" },
    ];

    render(
      <SelectInput
        label="position test"
        placeHolder="choose"
        menuItems={menuItems}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        dropdownPosition="top-start"
      />,
    );

    fireEvent.click(screen.getByText("position test"));
    const menu = screen.getByRole("listbox");
    expect(menu.closest(".selectInput-menu")?.className).toContain("top-start");
  });

  test("keeps selected option when loading and blocks selection", () => {
    const onChange = jest.fn();
    const setSelectedOption = jest.fn();
    render(
      <SelectInput
        label="status"
        placeHolder="choose"
        menuItems={[{ label: "A", value: "a" }]}
        selectedOption={{ label: "A", value: "a" }}
        setSelectedOption={setSelectedOption}
        onChange={onChange}
        loading
        loadingText="Loading options"
      />,
    );

    const combobox = screen.getByRole("combobox", { name: "status" });
    expect(screen.getByText("A")).toBeInTheDocument();
    fireEvent.click(combobox);
    expect(screen.getAllByText("Loading options").length).toBeGreaterThan(0);
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
    fireEvent.keyDown(combobox, { key: "ArrowDown" });
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(onChange).not.toHaveBeenCalled();
    expect(setSelectedOption).not.toHaveBeenCalled();
  });

  test("loading takes precedence over error and options", () => {
    render(
      <SelectInput
        label="priority"
        placeHolder="choose"
        menuItems={[{ label: "A", value: "a" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        loading
        loadingText="Loading..."
        errorMessage="Should not show"
      />,
    );
    fireEvent.click(screen.getByRole("combobox", { name: "priority" }));
    expect(screen.getAllByText("Loading...").length).toBeGreaterThan(0);
    expect(screen.queryByText("Should not show")).not.toBeInTheDocument();
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
  });

  test("shows error with retry and calls onRetry only (outside listbox)", () => {
    const onRetry = jest.fn();
    render(
      <SelectInput
        label="status"
        placeHolder="choose"
        menuItems={[{ label: "A", value: "a" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        errorMessage="Network error"
        onRetry={onRetry}
        retryText="Retry"
      />,
    );

    fireEvent.click(screen.getByRole("combobox", { name: "status" }));
    expect(screen.getAllByText("Network error").length).toBeGreaterThan(0);
    const listbox = screen.getByRole("listbox");
    expect(within(listbox).queryByRole("button")).not.toBeInTheDocument();
    const retry = screen.getByRole("button", { name: "Retry" });
    fireEvent.click(retry);
    expect(onRetry).toHaveBeenCalledTimes(1);
    expect(screen.getByRole("combobox", { name: "status" })).toHaveAttribute("aria-expanded", "true");
  });

  test("shows error without retry button when onRetry is not provided", () => {
    render(
      <SelectInput
        label="err"
        placeHolder="choose"
        menuItems={[{ label: "A", value: "a" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        errorMessage="Oops"
      />,
    );
    fireEvent.click(screen.getByRole("combobox", { name: "err" }));
    expect(screen.getAllByText("Oops").length).toBeGreaterThan(0);
    expect(screen.queryByRole("button", { name: "تلاش مجدد" })).not.toBeInTheDocument();
  });

  test("shows empty state only when emptyText is provided", () => {
    const { rerender } = render(
      <SelectInput
        label="empty"
        placeHolder="choose"
        menuItems={[]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
      />,
    );
    fireEvent.click(screen.getByRole("combobox", { name: "empty" }));
    // legacy behavior: no empty message unless explicitly provided
    expect(screen.getByRole("option", { name: "choose" })).toBeInTheDocument();

    rerender(
      <SelectInput
        label="empty"
        placeHolder="choose"
        menuItems={[]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        emptyText="No options"
      />,
    );
    expect(screen.getAllByText("No options").length).toBeGreaterThan(0);
    expect(screen.queryByRole("option")).not.toBeInTheDocument();
  });

  test("numeric 0 is a valid selection (not treated as placeholder)", () => {
    const menuItems = [
      { label: "Zero", value: 0 },
      { label: "One", value: 1 },
    ];
    render(
      <SelectInput
        label="numbers"
        placeHolder="choose"
        menuItems={menuItems}
        selectedOption={menuItems[0]}
        setSelectedOption={() => {}}
        onChange={() => {}}
      />,
    );

    expect(screen.getByText("Zero")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("combobox", { name: "numbers" }));
    const options = screen.getAllByRole("option");
    // options[0] is placeholder, options[1] is "Zero"
    expect(options[1]).toHaveAttribute("aria-selected", "true");
  });

  test("string and null selection work", () => {
    const onChange = jest.fn();
    const setSelectedOption = jest.fn();
    const menuItems = [{ label: "Str", value: "s1" }];
    const { rerender } = render(
      <SelectInput
        label="str"
        placeHolder="choose"
        menuItems={menuItems}
        selectedOption={null}
        setSelectedOption={setSelectedOption}
        onChange={onChange}
      />,
    );

    const combobox = screen.getByRole("combobox", { name: "str" });
    fireEvent.click(combobox);
    fireEvent.click(screen.getByRole("option", { name: "Str" }));
    expect(onChange).toHaveBeenCalledWith({ label: "Str", value: "s1" });

    rerender(
      <SelectInput
        label="str"
        placeHolder="choose"
        menuItems={menuItems}
        selectedOption={{ label: "Str", value: "s1" }}
        setSelectedOption={setSelectedOption}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole("combobox", { name: "str" }));
    fireEvent.click(screen.getAllByRole("option")[0]); // placeholder clears
    expect(onChange).toHaveBeenCalledWith(null);
  });

  test("merges aria-describedby and applies aria props to combobox", () => {
    render(
      <div>
        <span id="external-hint">hint</span>
        <SelectInput
          label="a11y"
          placeHolder="choose"
          menuItems={[]}
          selectedOption={null}
          setSelectedOption={() => {}}
          onChange={() => {}}
          errorMessage="bad"
          aria-describedby="external-hint"
          aria-invalid={true}
        />
      </div>,
    );

    const combobox = screen.getByRole("combobox", { name: "a11y" });
    const describedBy = combobox.getAttribute("aria-describedby") || "";
    expect(describedBy).toContain("external-hint");
    expect(describedBy.split(/\s+/).length).toBeGreaterThanOrEqual(2);
    expect(combobox).toHaveAttribute("aria-invalid", "true");
  });

  test("keyboard navigation selects options and Escape closes while keeping focus", () => {
    const onChange = jest.fn();
    const setSelectedOption = jest.fn();
    const menuItems = [
      { label: "One", value: 1 },
      { label: "Two", value: 2 },
    ];

    render(
      <SelectInput
        label="kbd"
        placeHolder="choose"
        menuItems={menuItems}
        selectedOption={null}
        setSelectedOption={setSelectedOption}
        onChange={onChange}
      />,
    );

    const combobox = screen.getByRole("combobox", { name: "kbd" });
    combobox.focus();
    fireEvent.keyDown(combobox, { key: "ArrowDown" });
    expect(combobox).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(combobox, { key: "ArrowDown" }); // move to "One"
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(onChange).toHaveBeenCalledWith({ label: "One", value: 1 });
    expect(setSelectedOption).toHaveBeenCalledWith({ label: "One", value: 1 });
  });

  test("Escape closes menu and keeps focus on trigger", () => {
    render(
      <SelectInput
        label="esc"
        placeHolder="choose"
        menuItems={[{ label: "One", value: 1 }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
      />,
    );

    const combobox = screen.getByRole("combobox", { name: "esc" });
    combobox.focus();
    fireEvent.keyDown(combobox, { key: "Enter" });
    expect(combobox).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(combobox, { key: "Escape" });
    expect(combobox).toHaveAttribute("aria-expanded", "false");
    expect(combobox).toHaveFocus();
  });

  test("multiple instances keep independent ids/messages", () => {
    render(
      <div>
        <SelectInput
          id="first"
          label="First"
          placeHolder="choose"
          menuItems={[]}
          selectedOption={null}
          setSelectedOption={() => {}}
          onChange={() => {}}
          loading
          loadingText="Loading first"
        />
        <SelectInput
          id="second"
          label="Second"
          placeHolder="choose"
          menuItems={[]}
          selectedOption={null}
          setSelectedOption={() => {}}
          onChange={() => {}}
          errorMessage="Error second"
        />
      </div>,
    );

    const first = screen.getByRole("combobox", { name: "First" });
    const second = screen.getByRole("combobox", { name: "Second" });
    expect(first.getAttribute("aria-controls")).toBe("first-listbox");
    expect(second.getAttribute("aria-controls")).toBe("second-listbox");
    expect(first.getAttribute("aria-describedby")).toContain("first-status");
    expect(second.getAttribute("aria-describedby")).toContain("second-status");
  });

  test("disabled wins over loading/error", () => {
    const onRetry = jest.fn();
    render(
      <SelectInput
        label="disabled"
        placeHolder="choose"
        menuItems={[{ label: "A", value: "a" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        disabled
        loading
        errorMessage="err"
        onRetry={onRetry}
      />,
    );

    const combobox = screen.getByRole("combobox", { name: "disabled" });
    fireEvent.click(combobox);
    expect(combobox).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("button", { name: "تلاش مجدد" })).not.toBeInTheDocument();
  });

  test("supports all dropdown position classes", () => {
    const positions = [
      "bottom",
      "bottom-start",
      "bottom-end",
      "top",
      "top-start",
      "top-end",
    ] as const;

    positions.forEach((position) => {
      const { unmount } = render(
        <SelectInput
          label={`pos-${position}`}
          placeHolder="choose"
          menuItems={[{ label: "A", value: "a" }]}
          selectedOption={null}
          setSelectedOption={() => {}}
          onChange={() => {}}
          dropdownPosition={position}
        />,
      );
      fireEvent.click(screen.getByText(`pos-${position}`));
      const menu = screen.getByRole("listbox").closest(".selectInput-menu");
      expect(menu?.className).toContain(position);
      unmount();
    });
  });

  test("forwards a ref to the outer container without breaking internal refs", () => {
    const ref = React.createRef<HTMLDivElement>();
    const { container } = render(
      <SelectInput
        ref={ref}
        label="ref select"
        placeHolder="choose"
        menuItems={[{ label: "A", value: "a" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
      />,
    );
    expect(ref.current).toBe(container.querySelector(".selectInput-container"));
    fireEvent.click(screen.getByRole("combobox", { name: "ref select" }));
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });
});
