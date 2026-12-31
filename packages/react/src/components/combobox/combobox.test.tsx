import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Combobox } from "./combobox";

const options = [
  { label: "React", value: "react" },
  { label: "TypeScript", value: "ts" },
  { label: "Tailwind CSS", value: "tailwind" },
];

describe("Combobox", () => {
  it("filters options and selects an item", () => {
    const onValueChange = vi.fn();
    render(
      <Combobox
        aria-label="Technology"
        options={options}
        onValueChange={onValueChange}
      />
    );

    const input = screen.getByRole("combobox", { name: "Technology" });
    fireEvent.focus(input);
    fireEvent.change(input, { target: { value: "type" } });

    expect(screen.getByRole("option", { name: "TypeScript" })).toBeInTheDocument();
    expect(screen.queryByRole("option", { name: "React" })).not.toBeInTheDocument();

    fireEvent.mouseDown(screen.getByRole("option", { name: "TypeScript" }));

    expect(onValueChange).toHaveBeenCalledWith("ts");
    expect(input).toHaveValue("TypeScript");
  });
});
