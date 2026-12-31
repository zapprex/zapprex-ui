import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Grid } from "./grid";

describe("Grid", () => {
  it("renders grid with default columns and gap", () => {
    render(<Grid data-testid="grid">Items</Grid>);

    expect(screen.getByTestId("grid")).toHaveClass(
      "grid",
      "grid-cols-1",
      "gap-4"
    );
  });

  it("applies columns, gap, and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Grid ref={ref} columns={3} gap="lg">
        Items
      </Grid>
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass("md:grid-cols-3", "gap-6");
  });
});
