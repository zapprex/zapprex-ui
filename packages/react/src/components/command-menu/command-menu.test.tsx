import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CommandMenu } from "./command-menu";

describe("CommandMenu", () => {
  it("filters commands and invokes onSelect", () => {
    const onNewFile = vi.fn();
    const onOpenChange = vi.fn();

    render(
      <CommandMenu
        open
        onOpenChange={onOpenChange}
        items={[
          { label: "New File", value: "new-file", onSelect: onNewFile },
          { label: "Open Settings", value: "settings" },
        ]}
      />
    );

    const search = screen.getByPlaceholderText("Type a command or search...");
    fireEvent.change(search, { target: { value: "New" } });

    expect(screen.getByRole("button", { name: "New File" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Open Settings" })
    ).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "New File" }));
    expect(onNewFile).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
