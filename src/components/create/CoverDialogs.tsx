import { Check, ImagePlus, X } from "lucide-react";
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
import { Button } from "@/components/ui/button";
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
  onAddPhotos: () => void;
  canAddPhotos: boolean;
  uploadErrors: readonly string[];
}

export function EditCoverDialog({
  open,
  photos,
  selectedIds,
  onOpenChange,
  onSave,
  onAddPhotos,
  canAddPhotos,
  uploadErrors,
}: EditCoverDialogProps) {
  const [draft, setDraft] = useState<string[]>([...selectedIds]);
  const [activeSlot, setActiveSlot] = useState<number | null>(null);
  const firstPhotoId = photos[0]?.id;
  useEffect(() => {
    if (open) {
      setDraft(selectedIds.length > 0 ? [...selectedIds] : firstPhotoId ? [firstPhotoId] : []);
      setActiveSlot(null);
    }
  }, [open, selectedIds, firstPhotoId]);

  function choosePhoto(id: string) {
    if (activeSlot === null) return;
    setDraft((prev) => {
      const next = [...prev];
      const previousSlot = next.indexOf(id);
      const replaced = next[activeSlot];
      if (previousSlot >= 0 && previousSlot !== activeSlot) {
        next[previousSlot] = replaced ?? "";
      }
      next[activeSlot] = id;
      return next;
    });
    setActiveSlot(null);
  }

  const selectedCount = draft.filter(Boolean).length;
  const slotLabels = ["Top left", "Top right", "Bottom left", "Bottom right"];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90dvh] max-w-lg overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display">Design your cover</DialogTitle>
          <DialogDescription>
            Choose 1 to {COVER_PHOTO_MAX} of your photos. One photo fills the cover; more make a
            collage.
          </DialogDescription>
        </DialogHeader>
        <div className="grid grid-cols-2 gap-2">
          {slotLabels.map((label, index) => {
            const photo = photos.find((item) => item.id === draft[index]);
            return (
              <div key={label} className="relative min-w-0">
                <Button
                  type="button"
                  variant="outline"
                  aria-label={`${photo ? "Change" : "Add"} ${label.toLowerCase()} cover photo`}
                  aria-pressed={activeSlot === index}
                  onClick={() => setActiveSlot(index)}
                  className={`relative flex aspect-[4/3] h-auto w-full flex-col overflow-hidden border-2 p-0 ${
                    activeSlot === index ? "border-foreground" : "border-dashed border-border"
                  }`}
                >
                  {photo ? (
                    <>
                      <img
                        src={photo.previewUrl}
                        alt={photo.name}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                      <span className="absolute inset-x-0 bottom-0 bg-card/95 py-1 text-xs text-foreground">
                        {label}
                      </span>
                    </>
                  ) : (
                    <>
                      <ImagePlus aria-hidden="true" className="text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{label}</span>
                    </>
                  )}
                </Button>
                {photo && (
                  <Button
                    type="button"
                    variant="secondary"
                    size="icon"
                    title={`Remove ${label.toLowerCase()} photo`}
                    aria-label={`Remove ${label.toLowerCase()} cover photo`}
                    className="absolute right-1 top-1 h-7 w-7"
                    onClick={() =>
                      setDraft((prev) => prev.map((id, slot) => (slot === index ? "" : id)))
                    }
                  >
                    <X aria-hidden="true" />
                  </Button>
                )}
              </div>
            );
          })}
        </div>
        {activeSlot !== null && (
          <div className="space-y-2">
            <p className="text-sm font-semibold text-foreground">{slotLabels[activeSlot]} photo</p>
            <ul className="grid max-h-40 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4">
              {photos.map((photo) => (
                <li key={photo.id}>
                  <Button
                    type="button"
                    variant="outline"
                    aria-label={`Use ${photo.name} on the cover`}
                    onClick={() => choosePhoto(photo.id)}
                    className="relative aspect-square h-auto w-full overflow-hidden p-0"
                  >
                    <img
                      src={photo.previewUrl}
                      alt={photo.name}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </Button>
                </li>
              ))}
            </ul>
          </div>
        )}
        <Button type="button" variant="outline" onClick={onAddPhotos} disabled={!canAddPhotos}>
          <ImagePlus aria-hidden="true" />{" "}
          {canAddPhotos ? "Upload another photo" : "Maximum photos reached"}
        </Button>
        {uploadErrors.length > 0 && (
          <p role="alert" className="text-sm text-destructive">
            {uploadErrors.join(" ")}
          </p>
        )}
        <p className="text-center text-xs text-muted-foreground">
          {selectedCount}/{COVER_PHOTO_MAX} photos selected
        </p>
        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            className={secondaryButton}
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button
            type="button"
            disabled={selectedCount === 0}
            className={`${primaryButton} inline-flex items-center gap-1.5`}
            onClick={() => {
              onSave(draft.filter(Boolean));
              onOpenChange(false);
            }}
          >
            <Check className="h-4 w-4" aria-hidden="true" /> Save cover
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
