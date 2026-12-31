import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Separator } from "./separator";

describe("Separator", () => {
  it("renders horizontal decorative separator by default", () => {
    render(<Separator data-testid="sep" />);

    const sep = screen.getByTestId("sep");
    expect(sep).toHaveAttribute("role", "none");
    expect(sep).toHaveClass("h-[1px]", "w-full", "bg-border");
  });

  it("renders semantic vertical separator when decorative is false", () => {
    render(
      <Separator
        data-testid="sep"
        orientation="vertical"
        decorative={false}
      />
    );

    const sep = screen.getByRole("separator");
    expect(sep).toHaveAttribute("aria-orientation", "vertical");
    expect(sep).toHaveClass("h-full", "w-[1px]");
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Separator ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
