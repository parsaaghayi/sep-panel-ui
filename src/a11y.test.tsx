import React, { useState } from "react";
import { render } from "@testing-library/react";
import { axe } from "jest-axe";
import Tabs from "./components/Tabs";
import Pagination from "./components/Pagination";
import Modal from "./components/Modal";
import DropDownMenu from "./components/DropDownMenu";
import FormField from "./components/FormField";
import FieldStatus from "./components/FieldStatus";

const TabsHost = () => {
  const [selectedTab, setSelectedTab] = useState(0);
  return (
    <Tabs
      tabTitles={["General", "Details"]}
      selectedTab={selectedTab}
      setSelectedTab={setSelectedTab}
      direction="ltr"
      ariaLabel="Sections"
      panels={[<p key="g">General</p>, <p key="d">Details</p>]}
    />
  );
};

const DropDownHost = () => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <DropDownMenu label="Menu" isOpen={isOpen} setIsOpen={setIsOpen} openningDirection="start">
      <ul>
        <li>One</li>
        <li>Two</li>
      </ul>
    </DropDownMenu>
  );
};

const ModalHost = () => {
  const [showModal, setShowModal] = useState(true);
  return (
    <Modal
      title="Confirm action"
      showModal={showModal}
      setShowModal={setShowModal}
      submitButtonLabel="Confirm"
      cancelButtonLabel="Cancel"
      onSubmit={() => {}}
    >
      <p>This action cannot be undone.</p>
    </Modal>
  );
};

describe("accessibility", () => {
  test("Tabs has no axe violations", async () => {
    const { container } = render(<TabsHost />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test("Pagination has no axe violations", async () => {
    const { container } = render(
      <Pagination currentPage={5} totalPage={27} setPageNumber={() => {}} direction="rtl" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test("Modal has no axe violations", async () => {
    const { baseElement } = render(<ModalHost />);
    expect(await axe(baseElement)).toHaveNoViolations();
  });

  test("DropDownMenu has no axe violations", async () => {
    const { container } = render(<DropDownHost />);
    expect(await axe(container)).toHaveNoViolations();
  });

  test("FormField wiring has no axe violations", async () => {
    const { container } = render(
      <FormField id="email" label="Email" required errorMessage="Invalid email">
        {(control) => <input type="email" {...control} />}
      </FormField>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });

  test("FieldStatus has no axe violations", async () => {
    const { container } = render(
      <FieldStatus kind="error" message="Something went wrong" onRetry={() => {}} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
