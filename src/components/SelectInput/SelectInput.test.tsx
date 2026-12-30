import React from "react";
import { render, fireEvent, screen, within } from "@testing-library/react";
import SelectInput, { type SelectOptionType } from "./SelectInput";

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
    expect(screen.getByRole("combobox", { name: "status" })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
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

  test("renders prefix and suffix together with decoupled directions", () => {
    render(
      <SelectInput
        label="adorn"
        placeHolder="choose"
        menuItems={[{ label: "One", value: 1 }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        prefix={<span data-testid="sel-prefix">P</span>}
        suffix={<span data-testid="sel-suffix">S</span>}
        valueDirection="ltr"
        placeholderDirection="rtl"
      />,
    );
    expect(screen.getByTestId("sel-prefix")).toBeInTheDocument();
    expect(screen.getByTestId("sel-suffix")).toBeInTheDocument();
    const combobox = screen.getByRole("combobox", { name: "adorn" });
    expect(combobox).toHaveAttribute("dir", "ltr");
    const container = combobox.closest(".selectInput-container")!;
    expect(container.className).toContain("selectInput-placeholder-rtl");
    const placeholder = combobox.querySelector(".selectInput-input-placeholder")!;
    expect(placeholder).toHaveAttribute("dir", "rtl");
  });

  test("automatic counter counts selected label; absent without maxLength; suffix wins", () => {
    const base = {
      label: "counter-select",
      placeHolder: "choose",
      menuItems: [{ label: "One", value: 1 }],
      setSelectedOption: () => {},
      onChange: () => {},
    };
    const { rerender } = render(<SelectInput {...base} selectedOption={null} maxLength={24} />);
    expect(screen.getByText("0/24")).toBeInTheDocument();

    rerender(<SelectInput {...base} selectedOption={{ label: "One", value: 1 }} maxLength={24} />);
    expect(screen.getByText("3/24")).toBeInTheDocument();

    rerender(<SelectInput {...base} selectedOption={null} />);
    expect(screen.queryByText(/\/24$/)).not.toBeInTheDocument();

    rerender(<SelectInput {...base} selectedOption={null} maxLength={24} suffix="unit" />);
    expect(screen.queryByText("0/24")).not.toBeInTheDocument();
    expect(screen.getByText("unit")).toBeInTheDocument();
  });

  const groupedItems = [
    { label: "Fruits", options: [{ label: "Apple", value: "apple" }, { label: "Banana", value: "banana" }] },
    { label: "Vegetables", options: [{ label: "Carrot", value: "carrot" }] },
  ];

  test("grouped options render headers and select items", () => {
    const onChange = jest.fn();
    render(
      <SelectInput
        label="grouped"
        placeHolder="choose"
        menuItems={groupedItems}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={onChange}
      />,
    );
    fireEvent.click(screen.getByRole("combobox"));
    expect(screen.getByText("Fruits")).toBeInTheDocument();
    expect(screen.getByText("Vegetables")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("option", { name: "Carrot" }));
    expect(onChange).toHaveBeenCalledWith({ label: "Carrot", value: "carrot" });
    // keyboard navigation still works across groups
    fireEvent.click(screen.getByRole("combobox"));
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "ArrowDown" });
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Enter" });
    expect(onChange).toHaveBeenLastCalledWith({ label: "Apple", value: "apple" });
  });

  test("searchable mode filters by label, hides empty groups, shows no-results", () => {
    render(
      <SelectInput
        label="searchable"
        placeHolder="choose"
        menuItems={groupedItems}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        searchable
      />,
    );
    fireEvent.click(screen.getByRole("combobox"));
    const search = screen.getByPlaceholderText("جستجو...");
    fireEvent.change(search, { target: { value: "app" } });
    expect(screen.getByRole("option", { name: "Apple" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Banana" })).not.toBeInTheDocument();
    expect(screen.queryByText("Vegetables")).not.toBeInTheDocument();

    fireEvent.change(search, { target: { value: "zzz" } });
    expect(screen.getByText("نتیجه‌ای یافت نشد")).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "Apple" })).not.toBeInTheDocument();
  });

  test("portal mode renders the menu on document.body and still selects", () => {
    const onChange = jest.fn();
    function Harness() {
      const [selected, setSelected] = React.useState<SelectOptionType | null>(null);
      return (
        <div style={{ overflow: "hidden", height: 60 }}>
          <SelectInput
            id="portal-owner"
            label="status"
            placeHolder="choose"
            menuItems={[{ label: "Active", value: "active" }]}
            selectedOption={selected}
            setSelectedOption={setSelected}
            onChange={onChange}
            portal
          />
        </div>
      );
    }
    render(<Harness />);
    const combobox = screen.getByRole("combobox");
    fireEvent.click(combobox);
    const menu = document.querySelector(".selectInput-menu")!;
    expect(menu).toHaveAttribute("data-portal", "true");
    expect(document.body.contains(menu)).toBe(true);
    expect(
      screen.getByRole("combobox").closest(".selectInput-container")?.contains(menu),
    ).toBe(false);
    fireEvent.click(screen.getByRole("option", { name: "Active" }));
    expect(onChange).toHaveBeenCalledWith({ label: "Active", value: "active" });
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  test("portal toggle: field click cycles open → closed → open with aria-expanded in sync", () => {
    render(
      <SelectInput
        label="status"
        placeHolder="choose"
        menuItems={[{ label: "Active", value: "active" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        portal
      />,
    );
    const combobox = screen.getByRole("combobox");
    expect(combobox).toHaveAttribute("aria-expanded", "false");
    // 1) open
    fireEvent.mouseDown(combobox);
    fireEvent.click(combobox);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(combobox).toHaveAttribute("aria-expanded", "true");
    // 2) close via the same field (no outside click needed)
    fireEvent.mouseDown(combobox);
    fireEvent.click(combobox);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(combobox).toHaveAttribute("aria-expanded", "false");
    // 3) reopen for real (not a stale reopen glitch)
    fireEvent.mouseDown(combobox);
    fireEvent.click(combobox);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    expect(combobox).toHaveAttribute("aria-expanded", "true");
  });

  test("portal toggle also works by clicking the dropdown arrow", () => {
    render(
      <SelectInput
        label="status"
        placeHolder="choose"
        menuItems={[{ label: "Active", value: "active" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        portal
      />,
    );
    const icon = document.querySelector(".selectInput-input-dropdownIcon") as HTMLElement;
    expect(icon).not.toBeNull();
    fireEvent.mouseDown(icon);
    fireEvent.click(icon);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.mouseDown(icon);
    fireEvent.click(icon);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    fireEvent.mouseDown(icon);
    fireEvent.click(icon);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  test("inline (non-portal) toggle sequence still works", () => {
    render(
      <SelectInput
        label="status"
        placeHolder="choose"
        menuItems={[{ label: "Active", value: "active" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
      />,
    );
    const combobox = screen.getByRole("combobox");
    fireEvent.click(combobox);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.click(combobox);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    fireEvent.click(combobox);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  test("portal menu inherits the field's typography via useFloatingPosition", () => {
    // jsdom does not cascade inherited styles the way browsers do, so assert
    // the mechanism: the hook copies the anchor's computed font onto the menu.
    const original = window.getComputedStyle;
    const spy = jest
      .spyOn(window, "getComputedStyle")
      .mockImplementation(((el: Element, pseudo?: string | null) => {
        const real = original.call(window, el, pseudo);
        if ((el as HTMLElement).getAttribute?.("role") === "combobox") {
          return new Proxy(real, {
            get(target, prop) {
              if (prop === "fontFamily") return "IRANYekan, Tahoma, sans-serif";
              if (prop === "fontSize") return "15px";
              if (prop === "lineHeight") return "22px";
              const value = Reflect.get(target, prop, target);
              return typeof value === "function" ? value.bind(target) : value;
            },
          }) as CSSStyleDeclaration;
        }
        return real;
      }) as typeof window.getComputedStyle);
    render(
      <SelectInput
        label="status"
        placeHolder="choose"
        menuItems={[{ label: "Active", value: "active" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
        portal
      />,
    );
    fireEvent.click(screen.getByRole("combobox"));
    const menu = document.querySelector(".selectInput-menu") as HTMLElement;
    expect(menu).toHaveAttribute("data-portal", "true");
    expect(menu.style.fontFamily).toContain("IRANYekan");
    expect(menu.style.fontSize).toBe("15px");
    spy.mockRestore();
  });

  test("portal: Escape closes the menu first (not the surrounding dialog)", () => {
    const onClose = jest.fn();
    render(
      <div role="dialog" aria-label="filters" onKeyDown={onClose}>
        <SelectInput
          label="status"
          placeHolder="choose"
          menuItems={[{ label: "Active", value: "active" }]}
          selectedOption={null}
          setSelectedOption={() => {}}
          onChange={() => {}}
          portal
        />
      </div>,
    );
    const combobox = screen.getByRole("combobox");
    combobox.focus();
    fireEvent.click(combobox);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
    fireEvent.keyDown(combobox, { key: "Escape" });
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(onClose).not.toHaveBeenCalled();
  });

  test("ReactNode label and hint", () => {
    render(
      <SelectInput
        label={<span data-testid="sel-label-node">City</span>}
        hint="Pick one"
        placeHolder="choose"
        menuItems={[{ label: "Tehran", value: "t" }]}
        selectedOption={null}
        setSelectedOption={() => {}}
        onChange={() => {}}
      />,
    );
    expect(screen.getByTestId("sel-label-node")).toBeInTheDocument();
    expect(screen.getByText("Pick one")).toBeInTheDocument();
    const combobox = screen.getByRole("combobox");
    expect(combobox.getAttribute("aria-describedby")).toContain("-hint");
  });
});
