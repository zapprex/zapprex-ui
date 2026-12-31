import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ThemeProvider } from "./theme-provider";
import { useTheme } from "../hooks/use-theme";

function ThemeProbe() {
  const { mode, resolvedMode, setMode } = useTheme();
  return (
    <div>
      <span data-testid="mode">{mode}</span>
      <span data-testid="resolved">{resolvedMode}</span>
      <button type="button" onClick={() => setMode("dark")}>
        Switch Dark
      </button>
    </div>
  );
}

describe("ThemeProvider", () => {
  it("provides default mode and updates mode", () => {
    render(
      <ThemeProvider defaultMode="light">
        <ThemeProbe />
      </ThemeProvider>
    );

    expect(screen.getByTestId("mode")).toHaveTextContent("light");
    expect(screen.getByTestId("resolved")).toHaveTextContent("light");

    fireEvent.click(screen.getByText("Switch Dark"));

    expect(screen.getByTestId("mode")).toHaveTextContent("dark");
    expect(screen.getByTestId("resolved")).toHaveTextContent("dark");
  });
});
