import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Onboarding from "./Onboarding";

const steps = [
  { title: "قدم ۱", description: "توضیح یک" },
  { title: "قدم ۲", description: "توضیح دو" },
];

describe("Onboarding", () => {
  test("next/back navigation and finish", () => {
    const onComplete = jest.fn();
    render(<Onboarding steps={steps} onComplete={onComplete} />);
    expect(screen.getByText("قدم ۱")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "بعدی" }));
    expect(screen.getByText("قدم ۲")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "قبلی" }));
    expect(screen.getByText("قدم ۱")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "بعدی" }));
    fireEvent.click(screen.getByRole("button", { name: "شروع" }));
    expect(onComplete).toHaveBeenCalledTimes(1);
  });

  test("skip", () => {
    const onSkip = jest.fn();
    render(<Onboarding steps={steps} onSkip={onSkip} />);
    fireEvent.click(screen.getByRole("button", { name: "رد کردن" }));
    expect(onSkip).toHaveBeenCalledTimes(1);
  });
});
