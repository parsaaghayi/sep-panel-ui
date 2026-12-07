import React, { useState } from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Tabs from "./Tabs";

const Host = ({
  direction,
  disabledTabs,
  panels,
}: {
  direction?: "rtl" | "ltr";
  disabledTabs?: number[];
  panels?: React.ReactNode[];
}) => {
  const [selectedTab, setSelectedTab] = useState(0);
  return (
    <Tabs
      tabTitles={["tab1", "tab2", "tab3"]}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      direction={direction}
      disabledTabs={disabledTabs}
      panels={panels}
    />
  );
};

describe("Tabs", () => {
  test("renders tablist and tabs with roving tabindex", () => {
    render(<Host />);

    expect(screen.getByRole("tablist")).toBeInTheDocument();
    const tabs = screen.getAllByRole("tab");
    expect(tabs).toHaveLength(3);
    expect(tabs[0]).toHaveAttribute("aria-selected", "true");
    expect(tabs[0]).toHaveAttribute("tabindex", "0");
    expect(tabs[1]).toHaveAttribute("tabindex", "-1");
  });

  test("selects a tab on click", () => {
    render(<Host />);
    fireEvent.click(screen.getByRole("tab", { name: "tab3" }));
    expect(screen.getByRole("tab", { name: "tab3" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "tab1" })).toHaveAttribute("aria-selected", "false");
  });

  test("ArrowRight moves forward in LTR and backward in RTL", () => {
    const { unmount } = render(<Host direction="ltr" />);
    screen.getByRole("tab", { name: "tab1" }).focus();
    fireEvent.keyDown(screen.getByRole("tab", { name: "tab1" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "tab2" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "tab2" })).toHaveFocus();
    unmount();

    render(<Host direction="rtl" />);
    fireEvent.click(screen.getByRole("tab", { name: "tab2" }));
    fireEvent.keyDown(screen.getByRole("tab", { name: "tab2" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "tab1" })).toHaveAttribute("aria-selected", "true");
  });

  test("Home and End jump to the first and last tab", () => {
    render(<Host />);
    fireEvent.click(screen.getByRole("tab", { name: "tab2" }));

    fireEvent.keyDown(screen.getByRole("tab", { name: "tab2" }), { key: "End" });
    expect(screen.getByRole("tab", { name: "tab3" })).toHaveAttribute("aria-selected", "true");

    fireEvent.keyDown(screen.getByRole("tab", { name: "tab3" }), { key: "Home" });
    expect(screen.getByRole("tab", { name: "tab1" })).toHaveAttribute("aria-selected", "true");
  });

  test("skips disabled tabs while navigating", () => {
    render(<Host direction="ltr" disabledTabs={[1]} />);
    const first = screen.getByRole("tab", { name: "tab1" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "tab3" })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("tab", { name: "tab2" })).toBeDisabled();
  });

  test("wraps around at the edges", () => {
    render(<Host direction="ltr" />);
    fireEvent.click(screen.getByRole("tab", { name: "tab3" }));
    fireEvent.keyDown(screen.getByRole("tab", { name: "tab3" }), { key: "ArrowRight" });
    expect(screen.getByRole("tab", { name: "tab1" })).toHaveAttribute("aria-selected", "true");
  });

  test("renders an accessible tabpanel only when panels are provided", () => {
    const { unmount } = render(<Host />);
    expect(screen.queryByRole("tabpanel")).not.toBeInTheDocument();
    unmount();

    render(<Host panels={["panel one", "panel two", "panel three"]} />);
    const panel = screen.getByRole("tabpanel");
    expect(panel).toHaveTextContent("panel one");
    expect(panel).toHaveAttribute("aria-labelledby");
    expect(screen.getByRole("tab", { name: "tab1" })).toHaveAttribute("aria-controls", panel.id);
  });

  test("updates tabpanel content when selection changes", () => {
    render(<Host panels={["panel one", "panel two", "panel three"]} />);
    fireEvent.click(screen.getByRole("tab", { name: "tab2" }));
    expect(screen.getByRole("tabpanel")).toHaveTextContent("panel two");
  });

  test("renders loading, error and empty states instead of the tablist", () => {
    const { rerender } = render(
      <Tabs
        tabTitles={["tab1"]}
        selectedTab={0}
        setSelectedTab={() => {}}
        loading
        loadingText="Loading tabs"
      />,
    );
    expect(screen.getByRole("status")).toHaveTextContent("Loading tabs");
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();

    rerender(
      <Tabs
        tabTitles={["tab1"]}
        selectedTab={0}
        setSelectedTab={() => {}}
        errorMessage="Could not load tabs"
        onRetry={() => {}}
      />,
    );
    expect(screen.getByRole("alert")).toHaveTextContent("Could not load tabs");
    expect(screen.getByRole("button", { name: "تلاش مجدد" })).toBeInTheDocument();

    rerender(
      <Tabs
        tabTitles={[]}
        selectedTab={0}
        setSelectedTab={() => {}}
        emptyText="No tabs yet"
      />,
    );
    expect(screen.getByText("No tabs yet")).toBeInTheDocument();
    expect(screen.queryByRole("tablist")).not.toBeInTheDocument();
  });
});
