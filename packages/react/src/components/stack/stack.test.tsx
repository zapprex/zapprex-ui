import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Stack } from "./stack";

describe("Stack", () => {
  it("renders vertical stack by default", () => {
    render(<Stack data-testid="stack">Items</Stack>);

    expect(screen.getByTestId("stack")).toHaveClass(
      "flex",
      "flex-col",
      "gap-4"
    );
  });

  it("applies horizontal direction, alignment, and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Stack
        ref={ref}
        direction="horizontal"
        gap="sm"
        align="center"
        justify="between"
      >
        Items
      </Stack>
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass(
      "flex-row",
      "gap-2",
      "items-center",
      "justify-between"
    );
  });
});
