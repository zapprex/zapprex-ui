import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("renders with default medium size", () => {
    render(<Textarea placeholder="Write a message" />);

    const textarea = screen.getByPlaceholderText("Write a message");
    expect(textarea.tagName).toBe("TEXTAREA");
    expect(textarea).toHaveClass("min-h-[96px]", "border-border");
  });

  it("applies size classes", () => {
    render(<Textarea size="lg" placeholder="Large textarea" />);

    const textarea = screen.getByPlaceholderText("Large textarea");
    expect(textarea).toHaveClass("min-h-[120px]", "px-4");
  });

  it("applies error styling and aria-invalid when error is true", () => {
    render(<Textarea error placeholder="Bio" />);

    const textarea = screen.getByPlaceholderText("Bio");
    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(textarea).toHaveClass("border-destructive");
  });

  it("handles onChange when enabled and supports disabled state", () => {
    const onChange = vi.fn();
    const { rerender } = render(
      <Textarea onChange={onChange} placeholder="Notes" />
    );

    const textarea = screen.getByPlaceholderText("Notes");
    fireEvent.change(textarea, { target: { value: "Hello Zapprex" } });
    expect(onChange).toHaveBeenCalledTimes(1);

    rerender(<Textarea disabled onChange={onChange} placeholder="Disabled" />);
    expect(screen.getByPlaceholderText("Disabled")).toBeDisabled();
  });

  it("forwards ref to the underlying textarea element", () => {
    const ref = React.createRef<HTMLTextAreaElement>();
    render(<Textarea ref={ref} placeholder="Ref textarea" />);

    expect(ref.current).toBeInstanceOf(HTMLTextAreaElement);
  });
});
