import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DatePicker } from "./date-picker";

describe("DatePicker", () => {
  it("renders a date input and fires onValueChange", () => {
    const onValueChange = vi.fn();
    render(<DatePicker aria-label="Start date" onValueChange={onValueChange} />);

    const input = screen.getByLabelText("Start date");
    expect(input).toHaveAttribute("type", "date");

    fireEvent.change(input, { target: { value: "2026-12-31" } });
    expect(onValueChange).toHaveBeenCalledWith("2026-12-31");
  });

  it("applies error state and forwards ref", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<DatePicker ref={ref} error aria-label="End date" />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
    expect(ref.current).toHaveAttribute("aria-invalid", "true");
    expect(ref.current).toHaveClass("border-destructive");
  });
});
