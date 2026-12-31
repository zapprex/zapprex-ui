import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./card";

describe("Card", () => {
  it("renders compound card sections", () => {
    render(
      <Card data-testid="card">
        <CardHeader>
          <CardTitle>Project Overview</CardTitle>
          <CardDescription>Summary of recent activity</CardDescription>
        </CardHeader>
        <CardContent>Main content</CardContent>
        <CardFooter>Footer actions</CardFooter>
      </Card>
    );

    expect(screen.getByTestId("card")).toHaveClass("rounded-lg", "border");
    expect(
      screen.getByRole("heading", { name: "Project Overview" })
    ).toBeInTheDocument();
    expect(screen.getByText("Summary of recent activity")).toBeInTheDocument();
    expect(screen.getByText("Main content")).toBeInTheDocument();
    expect(screen.getByText("Footer actions")).toBeInTheDocument();
  });

  it("forwards ref to Card", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<Card ref={ref}>Card</Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
