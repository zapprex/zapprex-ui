import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Calendar } from "./calendar";

describe("Calendar", () => {
  it("selects a day and navigates months", () => {
    const onValueChange = vi.fn();
    render(
      <Calendar
        defaultValue={new Date(2026, 0, 10)}
        onValueChange={onValueChange}
      />
    );

    expect(screen.getByText("January 2026")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "15" }));
    expect(onValueChange).toHaveBeenCalledTimes(1);
    const selectedDate = onValueChange.mock.calls[0][0] as Date;
    expect(selectedDate.getDate()).toBe(15);

    fireEvent.click(screen.getByRole("button", { name: "Next month" }));
    expect(screen.getByText("February 2026")).toBeInTheDocument();
  });
});
