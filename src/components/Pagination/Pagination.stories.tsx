import type { Meta, StoryObj } from "@storybook/react-webpack5";
import React, { useState } from "react";
import Pagination from "./Pagination";

const meta: Meta<typeof Pagination> = {
  title: "Components/Pagination",
  component: Pagination,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    direction: {
      control: { type: "select" },
      options: ["rtl", "ltr"],
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Persian: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(3);
    return (
      <Pagination
        currentPage={currentPage}
        totalPage={10}
        setPageNumber={setCurrentPage}
        direction="rtl"
      />
    );
  },
};

export const English: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    return (
      <Pagination
        currentPage={currentPage}
        totalPage={8}
        setPageNumber={setCurrentPage}
        direction="ltr"
      />
    );
  },
};

export const FirstPage: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    return (
      <Pagination
        currentPage={currentPage}
        totalPage={20}
        setPageNumber={setCurrentPage}
        direction="rtl"
      />
    );
  },
};

export const LastPage: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(20);
    return (
      <Pagination
        currentPage={currentPage}
        totalPage={20}
        setPageNumber={setCurrentPage}
        direction="rtl"
      />
    );
  },
};

export const MiddlePage: Story = {
  args: {
    currentPage: 10,
    totalPage: 20,
    direction: "rtl",
    setPageNumber: (page) => console.log("page", page),
  },
};

export const SinglePage: Story = {
  args: {
    currentPage: 1,
    totalPage: 1,
    direction: "rtl",
    setPageNumber: (page) => console.log("page", page),
  },
};

export const ManyPages: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(50);
    return (
      <Pagination
        currentPage={currentPage}
        totalPage={100}
        setPageNumber={setCurrentPage}
        direction="ltr"
      />
    );
  },
};

export const Loading: Story = {
  args: {
    currentPage: 5,
    totalPage: 27,
    direction: "rtl",
    loading: true,
    setPageNumber: (page) => console.log("page", page),
  },
};

export const EnglishLabels: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(4);
    return (
      <Pagination
        currentPage={currentPage}
        totalPage={12}
        setPageNumber={setCurrentPage}
        direction="ltr"
        labels={{
          pagination: "Pagination",
          prev: "Previous page",
          next: "Next page",
          gotoPlaceholder: "Go to page",
          gotoButton: "Go",
          page: "Page",
          loading: "Loading...",
        }}
      />
    );
  },
};
