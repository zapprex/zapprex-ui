import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Timeline, TimelineItem } from "./timeline";

describe("Timeline", () => {
  it("renders chronological timeline items", () => {
    render(
      <Timeline>
        <TimelineItem
          title="Order Placed"
          timestamp="10:00 AM"
          description="We received your order."
          active
        />
        <TimelineItem title="Shipped" timestamp="2:00 PM" />
      </Timeline>
    );

    expect(screen.getByText("Order Placed")).toBeInTheDocument();
    expect(screen.getByText("We received your order.")).toBeInTheDocument();
    expect(screen.getByText("Shipped")).toBeInTheDocument();
  });
});
