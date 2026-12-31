import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import {
  Form,
  FormDescription,
  FormField,
  FormLabel,
  FormMessage,
} from "./form";
import { Input } from "../input";

describe("Form", () => {
  it("renders form fields, description, validation message, and submits", () => {
    const onSubmit = vi.fn((e: React.FormEvent) => e.preventDefault());
    render(
      <Form onSubmit={onSubmit}>
        <FormField>
          <FormLabel htmlFor="username" required>
            Username
          </FormLabel>
          <Input id="username" error />
          <FormDescription>Your public display name.</FormDescription>
          <FormMessage>Username is required</FormMessage>
        </FormField>
        <button type="submit">Submit</button>
      </Form>
    );

    expect(screen.getByLabelText(/Username/)).toBeInTheDocument();
    expect(screen.getByText("Your public display name.")).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent(
      "Username is required"
    );

    fireEvent.click(screen.getByRole("button", { name: "Submit" }));
    expect(onSubmit).toHaveBeenCalledTimes(1);
  });
});
