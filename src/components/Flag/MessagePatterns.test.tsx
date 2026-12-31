import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import Flag from "./Flag";
import SectionMessage from "../SectionMessage";

it("expands flag details independently of dismissing the flag", () => {
  const onClose = jest.fn();
  render(
    <Flag
      title="Saved"
      description="Details"
      action={<button type="button">Open</button>}
      expandable
      closable
      onClose={onClose}
      closeLabel="Dismiss"
      expandLabel="Expand"
      collapseLabel="Collapse"
    />,
  );
  expect(screen.queryByRole("button", { name: "Open" })).not.toBeInTheDocument();
  const trigger = screen.getByRole("button", { name: "Expand" });
  fireEvent.click(trigger);
  expect(trigger).toHaveAttribute("aria-expanded", "true");
  expect(screen.getByRole("button", { name: "Open" })).toBeVisible();
  expect(onClose).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "Dismiss" }));
  expect(onClose).toHaveBeenCalledTimes(1);
});

it("renders change messages as non-urgent updates", () => {
  render(<SectionMessage kind="change" title="Updated" description="New reporting dates" />);
  expect(screen.getByRole("status")).toHaveTextContent("New reporting dates");
  expect(screen.queryByRole("alert")).not.toBeInTheDocument();
});
