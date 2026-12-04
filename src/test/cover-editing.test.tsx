import { fireEvent, render, screen, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { EditCoverDialog } from "@/components/create/CoverDialogs";

afterEach(cleanup);

describe("Cover photo changes", () => {
  const photos = [
    { id: "first", name: "first.jpg", sizeBytes: 100, previewUrl: "first.jpg" },
    { id: "second", name: "second.jpg", sizeBytes: 100, previewUrl: "second.jpg" },
  ];

  it("saves the replacement cover photo instead of the original", () => {
    const save = vi.fn();
    render(
      <EditCoverDialog
        open
        photos={photos}
        selectedIds={["first"]}
        onOpenChange={vi.fn()}
        onSave={save}
        onAddPhotos={vi.fn()}
        canAddPhotos
        uploadErrors={[]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Change top left cover photo" }));
    fireEvent.click(screen.getByRole("button", { name: "Use second.jpg on the cover" }));
    fireEvent.click(screen.getByRole("button", { name: "Save cover" }));
    expect(save).toHaveBeenCalledWith(["second"]);
  });

  it("does not save a replacement when the customer cancels", () => {
    const save = vi.fn();
    const close = vi.fn();
    render(
      <EditCoverDialog
        open
        photos={photos}
        selectedIds={["first"]}
        onOpenChange={close}
        onSave={save}
        onAddPhotos={vi.fn()}
        canAddPhotos
        uploadErrors={[]}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Change top left cover photo" }));
    fireEvent.click(screen.getByRole("button", { name: "Use second.jpg on the cover" }));
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(save).not.toHaveBeenCalled();
    expect(close).toHaveBeenCalledWith(false);
  });
});
