import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { EmptyState } from "./empty-state";

describe("EmptyState", () => {
  it("renders title, description, and action", () => {
    render(
      <EmptyState
        title="No projects found"
        description="Create your first project to get started."
        action={<button type="button">New Project</button>}
      />
    );

    expect(screen.getByText("No projects found")).toBeInTheDocument();
    expect(
      screen.getByText("Create your first project to get started.")
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "New Project" })
    ).toBeInTheDocument();
  });
});
