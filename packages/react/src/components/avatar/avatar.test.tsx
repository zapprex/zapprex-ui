import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar } from "./avatar";

describe("Avatar", () => {
  it("renders image when src is provided and falls back on error", () => {
    render(
      <Avatar
        src="https://example.com/avatar.png"
        alt="Zapprex User"
        fallback="ZU"
      />
    );

    const img = screen.getByRole("img", { name: "Zapprex User" });
    expect(img).toHaveAttribute("src", "https://example.com/avatar.png");

    fireEvent.error(img);
    expect(screen.getByText("ZU")).toBeInTheDocument();
  });

  it("renders fallback when src is omitted and forwards ref", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(<Avatar ref={ref} size="lg" fallback="AB" />);

    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current).toHaveClass("h-12", "w-12");
    expect(screen.getByText("AB")).toBeInTheDocument();
  });
});
