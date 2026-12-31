import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import ProgressIndicator from "./ProgressIndicator";

const meta: Meta<typeof ProgressIndicator> = {
  title: "Components/ProgressIndicator",
  component: ProgressIndicator,
  args: { count: 5, activeStep: 2 },
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Treatments: Story = {
  render: () => {
    const [activeStep, setActiveStep] = useState(2);
    return (
      <div style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        <ProgressIndicator
          count={5}
          activeStep={activeStep}
          onStepChange={setActiveStep}
          direction="rtl"
        />
        <ProgressIndicator
          count={5}
          activeStep={activeStep}
          onStepChange={setActiveStep}
          direction="ltr"
          previousLabel="Back"
          nextLabel="Next"
          formatStep={(step, count) => `Step ${step} of ${count}`}
          size="large"
          appearance="primary"
          spacing="cozy"
        />
        <ProgressIndicator
          count={5}
          activeStep={activeStep}
          onStepChange={setActiveStep}
          direction="rtl"
          spacing="compact"
          appearance="help"
        />
        <div style={{ background: "#253858", padding: 8 }}>
          <ProgressIndicator
            count={5}
            activeStep={activeStep}
            onStepChange={setActiveStep}
            direction="ltr"
            previousLabel="Back"
            nextLabel="Next"
            formatStep={(step, count) => `Step ${step} of ${count}`}
            appearance="inverted"
          />
        </div>
      </div>
    );
  },
};
