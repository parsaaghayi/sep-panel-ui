import React, { useRef } from "react";
import { render, screen } from "@testing-library/react";
import usePopoverPosition, { type PopoverPlacement } from "./usePopoverPosition";

function makeRect(overrides: Partial<DOMRect> = {}): DOMRect {
  return {
    x: 0,
    y: 0,
    width: 100,
    height: 40,
    top: 0,
    bottom: 40,
    left: 0,
    right: 100,
    toJSON: () => ({}),
    ...overrides,
  } as DOMRect;
}

function Host({ placement }: { placement: PopoverPlacement }) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const { placement: resolved } = usePopoverPosition({
    open: true,
    anchorRef,
    placement,
    estimatedMenuHeight: 120,
  });
  return (
    <div ref={anchorRef} data-testid="anchor" data-placement={resolved}>
      Anchor
    </div>
  );
}

describe("usePopoverPosition", () => {
  const originalRect = HTMLElement.prototype.getBoundingClientRect;

  afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = originalRect;
    jest.restoreAllMocks();
  });

  test("flips auto placement to the top when there is no room below", () => {
    HTMLElement.prototype.getBoundingClientRect = () =>
      makeRect({ top: 700, bottom: 740, left: 0, right: 100 });

    render(<Host placement="auto" />);

    expect(screen.getByTestId("anchor")).toHaveAttribute("data-placement", "top");
  });

  test("shifts an end placement to start when it would overflow the viewport", () => {
    HTMLElement.prototype.getBoundingClientRect = () =>
      makeRect({ top: 10, bottom: 50, left: 950, right: 1050 });

    render(<Host placement="bottom-end" />);

    expect(screen.getByTestId("anchor")).toHaveAttribute("data-placement", "bottom-start");
  });

  test("keeps an explicit placement when it fits", () => {
    HTMLElement.prototype.getBoundingClientRect = () =>
      makeRect({ top: 10, bottom: 50, left: 10, right: 110 });

    render(<Host placement="bottom-start" />);

    expect(screen.getByTestId("anchor")).toHaveAttribute("data-placement", "bottom-start");
  });
});
