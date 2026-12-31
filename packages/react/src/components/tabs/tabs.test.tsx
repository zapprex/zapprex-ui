import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./tabs";

describe("Tabs", () => {
  it("switches active tab content on click", () => {
    const onValueChange = vi.fn();
    render(
      <Tabs defaultValue="account" onValueChange={onValueChange}>
        <TabsList>
          <TabsTrigger value="account">Account</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
        </TabsList>
        <TabsContent value="account">Account settings</TabsContent>
        <TabsContent value="security">Security settings</TabsContent>
      </Tabs>
    );

    const accountTab = screen.getByRole("tab", { name: "Account" });
    const securityTab = screen.getByRole("tab", { name: "Security" });

    expect(accountTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Account settings")).toBeInTheDocument();
    expect(screen.queryByText("Security settings")).not.toBeInTheDocument();

    fireEvent.click(securityTab);

    expect(onValueChange).toHaveBeenCalledWith("security");
    expect(securityTab).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Security settings")).toBeInTheDocument();
  });
});
