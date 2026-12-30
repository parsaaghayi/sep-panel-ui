import React, { useRef } from "react";
import { act, fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import { useFloatingPosition } from "./useFloatingPosition";

function makeRect(overrides: Partial<DOMRect> = {}): DOMRect {
  return {
    x: 0,
    y: 0,
    width: 200,
    height: 40,
    top: 0,
    bottom: 40,
    left: 0,
    right: 200,
    toJSON: () => ({}),
    ...overrides,
  } as DOMRect;
}

let anchorRect = makeRect();
const originalRect = HTMLElement.prototype.getBoundingClientRect;

function Host({ onOut }: { onOut: () => void }) {
  const anchorRef = useRef<HTMLDivElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);
  const { style, placement } = useFloatingPosition({
    open: true,
    anchorRef,
    floatingRef,
    placement: "auto",
    onAnchorOutOfView: onOut,
  });
  return (
    <>
      <div ref={anchorRef} data-testid="anchor">
        Anchor
      </div>
      <div ref={floatingRef} data-testid="floating" data-placement={placement} style={style}>
        Float
      </div>
    </>
  );
}

describe("useFloatingPosition", () => {
  beforeEach(() => {
    anchorRect = makeRect();
    HTMLElement.prototype.getBoundingClientRect = function () {
      if ((this as HTMLElement).dataset?.testid === "anchor") return anchorRect;
      return makeRect();
    };
    Object.defineProperty(window, "innerWidth", { value: 1000, configurable: true });
    Object.defineProperty(window, "innerHeight", { value: 800, configurable: true });
  });

  afterEach(() => {
    HTMLElement.prototype.getBoundingClientRect = originalRect;
  });

  test("pins below the anchor when space allows", () => {
    render(<Host onOut={() => {}} />);
    const el = screen.getByTestId("floating");
    expect(el).toHaveAttribute("data-placement", "bottom");
    expect(el.style.position).toBe("fixed");
    expect(el.style.top).toBe("44px");
  });

  test("flips above when there is no room below (low viewport)", () => {
    anchorRect = makeRect({ top: 760, bottom: 800 });
    render(<Host onOut={() => {}} />);
    expect(screen.getByTestId("floating")).toHaveAttribute("data-placement", "top");
  });

  test("recomputes on scroll and reports when the anchor leaves the viewport", () => {
    const onOut = jest.fn();
    render(<Host onOut={onOut} />);
    anchorRect = makeRect({ top: -300, bottom: -260 });
    act(() => {
      fireEvent.scroll(window);
    });
    expect(onOut).toHaveBeenCalledTimes(1);
    // reported once, not on every scroll event
    act(() => {
      fireEvent.scroll(window);
    });
    expect(onOut).toHaveBeenCalledTimes(1);
  });
});
