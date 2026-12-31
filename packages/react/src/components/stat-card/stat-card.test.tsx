import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { StatCard } from "./stat-card";

describe("StatCard", () => {
  it("renders title, value, trend, and description", () => {
    render(
      <StatCard
        title="Total Revenue"
        value="$45,231"
        trend={{ value: "+12.5%", positive: true }}
        description="Compared to last month"
      />
    );

    expect(screen.getByText("Total Revenue")).toBeInTheDocument();
    expect(screen.getByText("$45,231")).toBeInTheDocument();
    expect(screen.getByText("+12.5%")).toBeInTheDocument();
    expect(screen.getByText("Compared to last month")).toBeInTheDocument();
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<StatCard ref={ref} title="Users" value="1,200" />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
