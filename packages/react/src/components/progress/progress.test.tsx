import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Progress } from "./progress";

describe("Progress", () => {
  it("renders progressbar with clamped aria-valuenow", () => {
    render(<Progress value={65} max={100} />);

    const bar = screen.getByRole("progressbar");
    expect(bar).toHaveAttribute("aria-valuemin", "0");
    expect(bar).toHaveAttribute("aria-valuemax", "100");
    expect(bar).toHaveAttribute("aria-valuenow", "65");
  });

  it("clamps out-of-range values and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Progress ref={ref} value={150} max={100} />);

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveAttribute("aria-valuenow", "100");
  });
});
