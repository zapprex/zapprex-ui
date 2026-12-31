import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./switch";

describe("Switch", () => {
  it("toggles checked state and calls onCheckedChange", () => {
    const onCheckedChange = vi.fn();
    render(<Switch aria-label="Airplane mode" onCheckedChange={onCheckedChange} />);

    const toggle = screen.getByRole("switch", { name: "Airplane mode" });
    expect(toggle).toHaveAttribute("aria-checked", "false");

    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-checked", "true");
    expect(onCheckedChange).toHaveBeenCalledWith(true);
  });

  it("does not toggle when disabled", () => {
    const onCheckedChange = vi.fn();
    render(
      <Switch
        disabled
        aria-label="Disabled switch"
        onCheckedChange={onCheckedChange}
      />
    );

    const toggle = screen.getByRole("switch", { name: "Disabled switch" });
    fireEvent.click(toggle);
    expect(onCheckedChange).not.toHaveBeenCalled();
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLButtonElement>();
    render(<Switch ref={ref} aria-label="Ref switch" />);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});
