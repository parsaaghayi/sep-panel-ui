import { act, renderHook } from "@testing-library/react";
import useControllableState from "./useControllableState";

describe("useControllableState", () => {
  test("tracks uncontrolled state and resolves updater functions", () => {
    const onChange = jest.fn();
    const { result } = renderHook(() =>
      useControllableState<number>({ defaultValue: 1, onChange }),
    );

    expect(result.current[0]).toBe(1);

    act(() => {
      result.current[1]((previous) => previous + 4);
    });

    expect(result.current[0]).toBe(5);
    expect(onChange).toHaveBeenCalledWith(5);
  });

  test("does not own the value in controlled mode", () => {
    const onChange = jest.fn();
    const { result, rerender } = renderHook(
      ({ value }: { value: number }) =>
        useControllableState<number>({ value, defaultValue: 99, onChange }),
      { initialProps: { value: 2 } },
    );

    act(() => {
      result.current[1]((previous) => previous + 1);
    });

    expect(onChange).toHaveBeenCalledWith(3);
    expect(result.current[0]).toBe(2);

    rerender({ value: 3 });
    expect(result.current[0]).toBe(3);
  });
});
