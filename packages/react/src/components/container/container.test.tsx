import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Container } from "./container";

describe("Container", () => {
  it("renders centered container with default xl size", () => {
    render(<Container data-testid="container">Content</Container>);

    expect(screen.getByTestId("container")).toHaveClass(
      "mx-auto",
      "w-full",
      "max-w-screen-xl"
    );
  });

  it("applies size variant and forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(
      <Container ref={ref} size="sm">
        Small
      </Container>
    );

    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current).toHaveClass("max-w-screen-sm");
  });
});
