import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Label } from "./label";
import { Input } from "../input";

describe("Label", () => {
  it("associates with a form control via htmlFor", () => {
    render(
      <div>
        <Label htmlFor="email">Email Address</Label>
        <Input id="email" placeholder="you@example.com" />
      </div>
    );

    const input = screen.getByLabelText("Email Address");
    expect(input).toHaveAttribute("id", "email");
  });

  it("renders a required indicator when required is true", () => {
    render(<Label required>Username</Label>);

    const asterisk = screen.getByText("*");
    expect(asterisk).toHaveAttribute("aria-hidden", "true");
  });

  it("merges custom className", () => {
    render(<Label className="text-base">Custom</Label>);

    expect(screen.getByText("Custom")).toHaveClass("text-base", "font-medium");
  });

  it("forwards ref to the underlying label element", () => {
    const ref = React.createRef<HTMLLabelElement>();
    render(<Label ref={ref}>Ref Label</Label>);

    expect(ref.current).toBeInstanceOf(HTMLLabelElement);
  });
});
