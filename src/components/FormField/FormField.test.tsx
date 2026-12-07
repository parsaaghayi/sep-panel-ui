import React from "react";
import { render, screen } from "@testing-library/react";
import FormField from "./FormField";

describe("FormField", () => {
  test("wires label, describedby and required to the control", () => {
    render(
      <FormField id="email" label="Email" required guidMessage="Use your work address">
        {(control) => <input type="email" {...control} />}
      </FormField>,
    );

    const input = screen.getByLabelText(/Email/);
    expect(input).toHaveAttribute("id", "email");
    expect(input).toHaveAttribute("required");
    expect(input.getAttribute("aria-describedby")).toBe("email-guidance");
    expect(screen.getByRole("status")).toHaveAttribute("id", "email-guidance");
  });

  test("merges external describedby with the error message", () => {
    render(
      <div>
        <span id="external-hint">hint</span>
        <FormField id="phone" label="Phone" errorMessage="Invalid" aria-describedby="external-hint">
          {(control) => <input {...control} />}
        </FormField>
      </div>,
    );

    const input = screen.getByLabelText("Phone");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-errormessage", "phone-error");
    expect(input.getAttribute("aria-describedby")).toBe("external-hint phone-error");
  });

  test("error takes precedence over success and guidance", () => {
    render(
      <FormField id="name" guidMessage="Guidance" successMessage="Saved" errorMessage="Required">
        {(control) => <input {...control} />}
      </FormField>,
    );

    expect(screen.getByRole("alert")).toHaveTextContent("Required");
    expect(screen.queryByText("Guidance")).not.toBeInTheDocument();
    expect(screen.queryByText("Saved")).not.toBeInTheDocument();
  });

  test("generates a stable id when none is provided", () => {
    render(<FormField label="Auto">{(control) => <input {...control} />}</FormField>);
    const input = screen.getByLabelText("Auto");
    expect(input.id).toMatch(/^form-field-/);
  });
});
