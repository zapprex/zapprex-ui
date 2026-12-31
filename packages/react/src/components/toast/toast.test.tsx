import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { ToastProvider, useToast } from "./toast";

function ToastTrigger() {
  const { toast } = useToast();
  return (
    <button
      type="button"
      onClick={() =>
        toast({
          title: "Saved",
          description: "Your changes have been saved.",
          duration: 0,
        })
      }
    >
      Show Toast
    </button>
  );
}

describe("Toast", () => {
  it("shows and dismisses toast notifications", () => {
    render(
      <ToastProvider>
        <ToastTrigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole("button", { name: "Show Toast" }));
    expect(screen.getByRole("status")).toBeInTheDocument();
    expect(screen.getByText("Saved")).toBeInTheDocument();

    fireEvent.click(
      screen.getByRole("button", { name: "Dismiss notification" })
    );
    expect(screen.queryByText("Saved")).not.toBeInTheDocument();
  });
});
