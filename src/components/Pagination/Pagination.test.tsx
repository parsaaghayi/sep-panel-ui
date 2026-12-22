import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import Pagination, { getPageItems } from "./Pagination";

describe("getPageItems", () => {
  test("returns nothing for an invalid total", () => {
    expect(getPageItems(1, 0)).toEqual([]);
    expect(getPageItems(1, -3)).toEqual([]);
  });

  test("returns every page when there are six or fewer", () => {
    expect(getPageItems(1, 1)).toEqual([1]);
    expect(getPageItems(3, 6)).toEqual([1, 2, 3, 4, 5, 6]);
  });

  test("handles the first page of a long list", () => {
    expect(getPageItems(1, 27)).toEqual([1, 2, 3, "ellipsis", 26, 27]);
  });

  test("handles pages two and three", () => {
    expect(getPageItems(2, 27)).toEqual([1, 2, 3, 4, "ellipsis", 26, 27]);
    expect(getPageItems(3, 27)).toEqual([1, 2, 3, 4, "ellipsis", 26, 27]);
  });

  test("handles a middle page", () => {
    expect(getPageItems(5, 27)).toEqual([1, 2, "ellipsis", 4, 5, 6, "ellipsis", 26, 27]);
  });

  test("omits the trailing ellipsis three pages before the end", () => {
    expect(getPageItems(24, 27)).toEqual([1, 2, "ellipsis", 23, 24, 25, 26, 27]);
  });

  test("handles the last three pages", () => {
    expect(getPageItems(25, 27)).toEqual([1, 2, 3, "ellipsis", 24, 25, 26, 27]);
    expect(getPageItems(26, 27)).toEqual([1, 2, 3, "ellipsis", 25, 26, 27]);
    expect(getPageItems(27, 27)).toEqual([1, 2, 3, "ellipsis", 26, 27]);
  });

  test("clamps out-of-range current pages", () => {
    expect(getPageItems(99, 10)[getPageItems(99, 10).length - 1]).toBe(10);
    expect(getPageItems(0, 10)[0]).toBe(1);
  });
});

describe("Pagination", () => {
  test("renders a navigation landmark with real buttons", () => {
    render(<Pagination currentPage={1} totalPage={27} setPageNumber={() => {}} direction="rtl" />);

    expect(screen.getByRole("navigation", { name: "صفحه‌بندی" })).toBeInTheDocument();
    const pageOne = screen.getByRole("button", { name: "صفحه 1" });
    expect(pageOne.tagName).toBe("BUTTON");
    expect(pageOne).toHaveAttribute("aria-current", "page");
  });

  test("calls setPageNumber when another page is clicked", () => {
    const setPageNumber = jest.fn();
    render(
      <Pagination currentPage={5} totalPage={27} setPageNumber={setPageNumber} direction="rtl" />,
    );

    fireEvent.click(screen.getByRole("button", { name: "صفحه 6" }));
    expect(setPageNumber).toHaveBeenCalledWith(6);
  });

  test("does not call setPageNumber for the current page", () => {
    const setPageNumber = jest.fn();
    render(
      <Pagination currentPage={5} totalPage={27} setPageNumber={setPageNumber} direction="rtl" />,
    );

    fireEvent.click(screen.getByRole("button", { name: "صفحه 5" }));
    expect(setPageNumber).not.toHaveBeenCalled();
  });

  test("disables previous on the first page and next on the last page", () => {
    const { unmount } = render(
      <Pagination currentPage={1} totalPage={10} setPageNumber={() => {}} direction="rtl" />,
    );
    expect(screen.getByRole("button", { name: "صفحه قبل" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "صفحه بعد" })).not.toBeDisabled();
    unmount();

    render(<Pagination currentPage={10} totalPage={10} setPageNumber={() => {}} direction="rtl" />);
    expect(screen.getByRole("button", { name: "صفحه قبل" })).not.toBeDisabled();
    expect(screen.getByRole("button", { name: "صفحه بعد" })).toBeDisabled();
  });

  test("go-to-page input navigates on Enter and on button click", () => {
    const setPageNumber = jest.fn();
    render(
      <Pagination currentPage={1} totalPage={27} setPageNumber={setPageNumber} direction="rtl" />,
    );

    const input = screen.getByRole("spinbutton", { name: "رفتن به صفحه" });
    fireEvent.change(input, { target: { value: "12" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(setPageNumber).toHaveBeenCalledWith(12);

    fireEvent.change(input, { target: { value: "3" } });
    fireEvent.click(screen.getByRole("button", { name: "برو" }));
    expect(setPageNumber).toHaveBeenCalledWith(3);
  });

  test("ignores out-of-range go-to values", () => {
    const setPageNumber = jest.fn();
    render(
      <Pagination currentPage={1} totalPage={27} setPageNumber={setPageNumber} direction="rtl" />,
    );

    const input = screen.getByRole("spinbutton", { name: "رفتن به صفحه" });
    fireEvent.change(input, { target: { value: "100" } });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(setPageNumber).not.toHaveBeenCalled();
  });

  test("blocks every interaction while loading and announces it", () => {
    const setPageNumber = jest.fn();
    render(
      <Pagination
        currentPage={5}
        totalPage={27}
        setPageNumber={setPageNumber}
        direction="rtl"
        loading
        loadingText="Loading pages"
      />,
    );

    expect(screen.getByRole("status")).toHaveTextContent("Loading pages");
    expect(screen.getByRole("navigation")).toHaveAttribute("aria-busy", "true");
    fireEvent.click(screen.getByRole("button", { name: "صفحه 6" }));
    expect(setPageNumber).not.toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "صفحه 6" })).toBeDisabled();
  });

  test("supports localised labels", () => {
    render(
      <Pagination
        currentPage={1}
        totalPage={3}
        setPageNumber={() => {}}
        direction="ltr"
        labels={{ pagination: "Pagination", prev: "Previous", next: "Next", page: "Page" }}
      />,
    );

    expect(screen.getByRole("navigation", { name: "Pagination" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Previous" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Page 2" })).toBeInTheDocument();
  });

  test("forwards a ref to the navigation landmark", () => {
    const ref = React.createRef<HTMLElement>();
    render(
      <Pagination
        ref={ref}
        currentPage={1}
        totalPage={3}
        setPageNumber={() => {}}
        direction="ltr"
      />,
    );
    expect(ref.current).toBe(screen.getByRole("navigation"));
  });

  test("go-to input supports prefix/suffix, decoupled directions and counter", () => {
    render(
      <Pagination
        currentPage={1}
        totalPage={10}
        setPageNumber={() => {}}
        direction="rtl"
        valueDirection="ltr"
        placeholderDirection="rtl"
        prefix="صفحه"
        maxLength={3}
      />,
    );
    expect(screen.getByText("صفحه")).toBeInTheDocument();
    const input = screen.getByPlaceholderText(/رفتن/);
    expect(input).toHaveAttribute("dir", "ltr");
    expect(input.closest(".paginationGotoBox")!.className).toContain("pagination-placeholder-rtl");
    expect(screen.getByText("0/3")).toBeInTheDocument();
  });
});
