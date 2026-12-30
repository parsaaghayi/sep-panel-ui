import React from "react";
import { render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import Avatar, { AvatarGroup } from "./index";

describe("Avatar", () => {
  test("renders the default image avatar", () => {
    const { container } = render(<Avatar />);
    expect(container.querySelector(".avatar-defaultImage")).not.toBeNull();
  });

  test("sizes map to data-size, default md", () => {
    const { rerender } = render(<Avatar picUrl="/me.png" />);
    expect(document.querySelector(".avatar-container")).toHaveAttribute("data-size", "md");
    rerender(<Avatar picUrl="/me.png" size="lg" />);
    expect(document.querySelector(".avatar-container")).toHaveAttribute("data-size", "lg");
    expect(document.querySelector(".avatar-container")).toHaveClass("avatar-lg");
  });

  test("initials fallback when no image", () => {
    render(<Avatar initials="ap" />);
    expect(screen.getByText("AP")).toBeInTheDocument();
  });

  test("image wins over initials", () => {
    render(<Avatar picUrl="/me.png" initials="AP" />);
    expect(screen.queryByText("AP")).not.toBeInTheDocument();
  });

  test("alt provides accessible name; without it the avatar is decorative", () => {
    const { rerender } = render(<Avatar picUrl="/me.png" alt="Parsa Aghaei" />);
    expect(screen.getByRole("img", { name: "Parsa Aghaei" })).toBeInTheDocument();
    rerender(<Avatar picUrl="/me.png" />);
    expect(document.querySelector(".avatar-container")).toHaveAttribute("aria-hidden", "true");
  });

  test("status dot renders with its class and custom color", () => {
    const { rerender } = render(<Avatar picUrl="/me.png" status="online" />);
    expect(document.querySelector(".avatar-status-online")).not.toBeNull();
    rerender(<Avatar picUrl="/me.png" status="busy" statusColor="#123456" />);
    const dot = document.querySelector(".avatar-status-busy") as HTMLElement;
    expect(dot).toHaveStyle({ backgroundColor: "#123456" });
  });
});

describe("AvatarGroup", () => {
  test("renders items and collapses overflow into +N", () => {
    render(
      <AvatarGroup
        items={[
          { picUrl: "/a.png" },
          { picUrl: "/b.png" },
          { picUrl: "/c.png" },
          { picUrl: "/d.png" },
        ]}
        max={2}
      />,
    );
    expect(document.querySelectorAll(".avatar-container")).toHaveLength(2);
    expect(screen.getByText("+2")).toBeInTheDocument();
  });

  test("renders children without overflow when max omitted", () => {
    render(
      <AvatarGroup>
        <Avatar initials="AB" />
        <Avatar initials="CD" />
      </AvatarGroup>,
    );
    expect(screen.getByText("AB")).toBeInTheDocument();
    expect(screen.getByText("CD")).toBeInTheDocument();
    expect(document.querySelector(".avatar-group-overflow")).toBeNull();
  });
});
