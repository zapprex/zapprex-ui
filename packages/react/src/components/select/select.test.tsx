import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Select } from "./select";

describe("Select", () => {
  it("renders options prop and handles change", () => {
    const onChange = vi.fn();
    render(
      <Select
        aria-label="Framework"
        defaultValue=""
        placeholder="Choose one"
        onChange={onChange}
        options={[
          { label: "React", value: "react" },
          { label: "Next.js", value: "nextjs" },
        ]}
      />
    );

    const select = screen.getByRole("combobox", { name: "Framework" });
    fireEvent.change(select, { target: { value: "nextjs" } });

    expect(onChange).toHaveBeenCalledTimes(1);
    expect(select).toHaveValue("nextjs");
  });

  it("applies error state and forwards ref", () => {
    const ref = React.createRef<HTMLSelectElement>();
    render(
      <Select ref={ref} error aria-label="Role">
        <option value="admin">Admin</option>
      </Select>
    );

    expect(ref.current).toBeInstanceOf(HTMLSelectElement);
    expect(ref.current).toHaveAttribute("aria-invalid", "true");
    expect(ref.current).toHaveClass("border-destructive");
  });
});
