import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { DataTable } from "./data-table";

interface UserRow extends Record<string, unknown> {
  id: number;
  name: string;
  role: string;
}

describe("DataTable", () => {
  it("renders columns and rows", () => {
    const data: UserRow[] = [
      { id: 1, name: "Alice", role: "Admin" },
      { id: 2, name: "Bob", role: "Member" },
    ];

    render(
      <DataTable
        columns={[
          { key: "name", header: "Name" },
          { key: "role", header: "Role" },
        ]}
        data={data}
        keyExtractor={(row) => row.id}
      />
    );

    expect(screen.getByRole("table")).toBeInTheDocument();
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Member")).toBeInTheDocument();
  });

  it("renders emptyText when data is empty", () => {
    render(
      <DataTable
        columns={[{ key: "name", header: "Name" }]}
        data={[]}
        emptyText="Nothing here"
      />
    );

    expect(screen.getByText("Nothing here")).toBeInTheDocument();
  });
});
