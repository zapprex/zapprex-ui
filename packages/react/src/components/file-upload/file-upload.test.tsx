import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FileUpload } from "./file-upload";

describe("FileUpload", () => {
  it("selects files and allows removing a selected file", () => {
    const onFilesChange = vi.fn();
    const { container } = render(
      <FileUpload
        multiple
        onFilesChange={onFilesChange}
        description="PNG or JPG up to 5MB"
      />
    );

    const fileInput = container.querySelector(
      'input[type="file"]'
    ) as HTMLInputElement;
    const file = new File(["hello"], "avatar.png", { type: "image/png" });

    fireEvent.change(fileInput, { target: { files: [file] } });

    expect(onFilesChange).toHaveBeenCalledWith([file]);
    expect(screen.getByText("avatar.png")).toBeInTheDocument();

    fireEvent.click(screen.getByRole("button", { name: "Remove avatar.png" }));
    expect(onFilesChange).toHaveBeenLastCalledWith([]);
    expect(screen.queryByText("avatar.png")).not.toBeInTheDocument();
  });
});
