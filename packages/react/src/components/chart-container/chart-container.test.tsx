import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ChartContainer } from "./chart-container";

describe("ChartContainer", () => {
  it("renders title, description, and chart content", () => {
    render(
      <ChartContainer title="Monthly Traffic" description="Last 30 days">
        <div>Chart SVG</div>
      </ChartContainer>
    );

    expect(screen.getByText("Monthly Traffic")).toBeInTheDocument();
    expect(screen.getByText("Last 30 days")).toBeInTheDocument();
    expect(screen.getByText("Chart SVG")).toBeInTheDocument();
  });
});
