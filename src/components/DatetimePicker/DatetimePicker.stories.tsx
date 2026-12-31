import React, { useState } from "react";
import type { Meta, StoryObj } from "@storybook/react-webpack5";
import Modal from "../Modal";
import DatetimePicker from "./DatetimePicker";

const meta: Meta<typeof DatetimePicker> = {
  title: "Components/DatetimePicker",
  component: DatetimePicker,
  tags: ["autodocs"],
};
export default meta;
type Story = StoryObj<typeof meta>;

export const Directions: Story = {
  render: () => (
    <div style={{ display: "grid", gap: 20, maxWidth: 460 }}>
      <DatetimePicker
        label="زمان اجرا"
        defaultValue={{ date: null, time: "09:30" }}
        dateProps={{ preset: "persian" }}
      />
      <DatetimePicker
        label="Run at"
        locale="en"
        dateProps={{ calendar: "gregorian" }}
        timeProps={{ minuteStep: 15 }}
      />
    </div>
  ),
};

export const PortalledInModal: Story = {
  render: () => {
    const [show, setShow] = useState(true);
    return (
      <>
        <button type="button" onClick={() => setShow(true)}>
          Open scheduling modal
        </button>
        <Modal showModal={show} setShowModal={setShow} title="Scheduling" portal>
          <div style={{ maxHeight: 160, overflow: "auto", padding: 8 }}>
            <DatetimePicker
              label="Run at"
              locale="en"
              dateProps={{ calendar: "gregorian" }}
              timeProps={{ searchable: true }}
              portal
            />
          </div>
        </Modal>
      </>
    );
  },
};
