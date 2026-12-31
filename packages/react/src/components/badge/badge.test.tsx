import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("renders with default variant and medium size", () => {
    render(<Badge>New</Badge>);

    const badge = screen.getByText("New");
    expect(badge.tagName).toBe("SPAN");
    expect(badge).toHaveClass("bg-primary", "px-2.5", "text-xs");
  });

  it("applies variant and size classes", () => {
    render(
      <Badge variant="outline" size="sm">
        Beta
      </Badge>
    );

    const badge = screen.getByText("Beta");
    expect(badge).toHaveClass("border", "bg-background", "px-2");
  });

  it("applies destructive variant", () => {
    render(<Badge variant="destructive">Error</Badge>);

    expect(screen.getByText("Error")).toHaveClass("bg-destructive");
  });

  it("merges custom className and forwards ref", () => {
    const ref = React.createRef<HTMLSpanElement>();
    render(
      <Badge ref={ref} className="uppercase">
        Status
      </Badge>
    );

    expect(ref.current).toBeInstanceOf(HTMLSpanElement);
    expect(ref.current).toHaveClass("uppercase", "rounded-full");
  });
});
