import React, { useState } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import ProgressIndicator from "./ProgressIndicator";

it("exposes the current step and navigates to the boundaries in RTL", () => {
  function Harness() {
    const [active, setActive] = useState(0);
    return (
      <ProgressIndicator
        count={2}
        direction="rtl"
        activeStep={active}
        onStepChange={setActive}
        formatStep={(step, count) => `Step ${step} of ${count}`}
        previousLabel="Back"
        nextLabel="Next"
      />
    );
  }
  render(<Harness />);
  expect(screen.getByRole("img", { name: "Step 1 of 2" }).parentElement).toHaveAttribute(
    "dir",
    "rtl",
  );
  expect(screen.getByRole("button", { name: "Back" })).toBeDisabled();
  fireEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(screen.getByRole("img", { name: "Step 2 of 2" })).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Next" })).toBeDisabled();
});
