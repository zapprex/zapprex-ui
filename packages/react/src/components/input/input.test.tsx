import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Input } from "./input";

describe("Input", () => {
  it("renders with default type and medium size", () => {
    render(<Input placeholder="Enter your name" />);

    const input = screen.getByPlaceholderText("Enter your name");
    expect(input).toHaveAttribute("type", "text");
    expect(input).toHaveClass("h-10", "border-border");
  });

  it("applies size classes", () => {
    render(<Input size="lg" placeholder="Large input" />);

    const input = screen.getByPlaceholderText("Large input");
    expect(input).toHaveClass("h-11", "px-4");
  });

  it("applies error styling and aria-invalid when error is true", () => {
    render(<Input error placeholder="Email" />);

    const input = screen.getByPlaceholderText("Email");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveClass("border-destructive");
  });

  it("handles onChange when enabled and supports disabled state", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Input onChange={onChange} placeholder="Username" />
    );

    const input = screen.getByPlaceholderText("Username");
    fireEvent.change(input, { target: { value: "zapprex" } });
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(<Input disabled onChange={onChange} placeholder="Disabled" />);
    expect(screen.getByPlaceholderText("Disabled")).toBeDisabled();
  });

  it("forwards ref to the underlying input element", () => {
    const ref = React.createRef<HTMLInputElement>();
    render(<Input ref={ref} placeholder="Ref input" />);

    expect(ref.current).toBeInstanceOf(HTMLInputElement);
  });
});
