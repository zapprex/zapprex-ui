import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { RadioGroup, RadioGroupItem } from "./radio-group";

describe("RadioGroup", () => {
  it("selects an option and fires onValueChange", () => {
    const onValueChange = vi.fn();
    render(
      <RadioGroup defaultValue="monthly" onValueChange={onValueChange}>
        <RadioGroupItem value="monthly" label="Monthly" />
        <RadioGroupItem value="yearly" label="Yearly" />
      </RadioGroup>
    );

    const monthly = screen.getByRole("radio", { name: "Monthly" });
    const yearly = screen.getByRole("radio", { name: "Yearly" });

    expect(monthly).toBeChecked();
    expect(yearly).not.toBeChecked();

    fireEvent.click(yearly);

    expect(onValueChange).toHaveBeenCalledWith("yearly");
    expect(yearly).toBeChecked();
    expect(monthly).not.toBeChecked();
  });
});
