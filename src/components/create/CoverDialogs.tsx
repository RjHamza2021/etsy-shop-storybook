import { Check } from "lucide-react";
import { useEffect, useState } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import type { UploadedPhoto } from "@/lib/builder-validation";

const TITLE_MAX = 60;
const COVER_PHOTO_MAX = 4;

const primaryButton =
  "rounded-full border-2 border-foreground bg-primary px-5 py-2 font-display text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-40";
const secondaryButton =
  "rounded-full border border-border bg-background px-5 py-2 font-display text-sm font-semibold text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

interface EditTitleDialogProps {
  open: boolean;
  title: string;
  onOpenChange: (open: boolean) => void;
  onSave: (title: string) => void;
}

export function EditTitleDialog({ open, title, onOpenChange, onSave }: EditTitleDialogProps) {
  const [draft, setDraft] = useState(title);
  useEffect(() => {
    if (open) setDraft(title);
  }, [open, title]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="font-display">Edit book title</DialogTitle>
          <DialogDescription>
            Enter a new title for your coloring book cover. The title is shown in capital letters.
            Leave it blank to remove the title from the cover.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={(event) => {
            event.preventDefault();
            onSave(draft.trim());
            onOpenChange(false);
          }}
        >
          <Input
            value={draft}
            maxLength={TITLE_MAX}
            onChange={(event) => setDraft(event.target.value)}
            aria-label="Book title"
            autoFocus
          />
          <DialogFooter className="mt-5 gap-2">
            <button type="button" className={secondaryButton} onClick={() => onOpenChange(false)}>
              Cancel
            </button>
            <button type="submit" className={primaryButton}>
              Save
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

interface EditCoverDialogProps {
  open: boolean;
  photos: readonly UploadedPhoto[];
  selectedIds: readonly string[];
  onOpenChange: (open: boolean) => void;
  onSave: (ids: string[]) => void;
}

export function EditCoverDialog({
  open,
  photos,
  selectedIds,
  onOpenChange,
  onSave,
}: EditCoverDialogProps) {
  const [draft, setDraft] = useState<string[]>([...selectedIds]);
  useEffect(() => {
    if (open) setDraft([...selectedIds]);
  }, [open, selectedIds]);

  function toggle(id: string) {
    setDraft((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= COVER_PHOTO_MAX) return prev;
      return [...prev, id];
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-display">Design your cover</DialogTitle>
          <DialogDescription>
            Choose 1 to {COVER_PHOTO_MAX} of your photos. One photo fills the cover; more make a
            collage.
          </DialogDescription>
        </DialogHeader>
        <ul className="grid max-h-72 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4">
          {photos.map((photo) => {
            const order = draft.indexOf(photo.id);
            const selected = order >= 0;
            return (
              <li key={photo.id}>
                <button
                  type="button"
                  aria-pressed={selected}
                  aria-label={`${selected ? "Remove" : "Use"} ${photo.name} on the cover`}
                  onClick={() => toggle(photo.id)}
                  className={`relative block aspect-square w-full overflow-hidden rounded-xl border-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    selected ? "border-foreground" : "border-border"
                  }`}
                >
                  <img src={photo.previewUrl} alt="" className="h-full w-full object-cover" />
                  {selected && (
                    <span className="absolute right-1 top-1 inline-flex h-6 w-6 items-center justify-center rounded-full border-2 border-foreground bg-primary text-xs font-bold text-primary-foreground">
                      {order + 1}
                    </span>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
        <p className="text-center text-xs text-muted-foreground">
          {draft.length}/{COVER_PHOTO_MAX} photos selected
        </p>
        <DialogFooter className="gap-2">
          <button type="button" className={secondaryButton} onClick={() => onOpenChange(false)}>
            Cancel
          </button>
          <button
            type="button"
            disabled={draft.length === 0}
            className={`${primaryButton} inline-flex items-center gap-1.5`}
            onClick={() => {
              onSave(draft);
              onOpenChange(false);
            }}
          >
            <Check className="h-4 w-4" aria-hidden="true" /> Save cover
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
