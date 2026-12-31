import React from "react";
import { fireEvent, render, screen, within } from "@testing-library/react";
import Spotlight from "./Spotlight";

it.each([false, true])("anchors onboarding on demand and completes with portal=%s", (portal) => {
  const onComplete = jest.fn();
  const { container } = render(
    <Spotlight
      trigger="Guide"
      dialogLabel="Guided tour"
      portal={portal}
      steps={[{ title: "First tip" }, { title: "Second tip" }]}
      nextLabel="Next"
      finishLabel="Finish"
      onComplete={onComplete}
    />,
  );
  const trigger = screen.getByRole("button", { name: "Guide" });
  fireEvent.click(trigger);
  const panel = screen.getByRole("dialog", { name: "Guided tour" });
  expect(container.contains(panel)).toBe(!portal);
  expect(trigger).toHaveAttribute("aria-controls", panel.id);
  fireEvent.click(within(panel).getByRole("button", { name: "Next" }));
  expect(panel).toHaveTextContent("Second tip");
  fireEvent.click(within(panel).getByRole("button", { name: "Finish" }));
  expect(onComplete).toHaveBeenCalledTimes(1);
  expect(trigger).toHaveAttribute("aria-expanded", "false");
  expect(trigger).toHaveFocus();
});
