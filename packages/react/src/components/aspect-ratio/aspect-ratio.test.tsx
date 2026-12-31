import * as React from "react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AspectRatio } from "./aspect-ratio";

describe("AspectRatio", () => {
  it("applies paddingBottom based on ratio", () => {
    render(
      <AspectRatio data-testid="ratio" ratio={16 / 9}>
        <div>Media</div>
      </AspectRatio>
    );

    const el = screen.getByTestId("ratio");
    expect(el).toHaveStyle({ paddingBottom: `${100 / (16 / 9)}%` });
    expect(screen.getByText("Media")).toBeInTheDocument();
  });

  it("forwards ref", () => {
    const ref = React.createRef<HTMLDivElement>();
    render(<AspectRatio ref={ref}>Content</AspectRatio>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});
