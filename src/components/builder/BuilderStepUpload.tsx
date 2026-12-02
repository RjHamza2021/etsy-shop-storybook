import { ImagePlus, X } from "lucide-react";
import { useRef, type ChangeEvent } from "react";

import { PHOTO_UPLOAD_RULES } from "@/content/rules";
import { validatePhotoFiles, type UploadedPhoto } from "@/lib/builder-validation";

interface BuilderStepUploadProps {
  photos: readonly UploadedPhoto[];
  maxPhotos: number;
  errors: readonly string[];
  onAddPhotos: (files: File[], validationErrors: string[]) => void;
  onRemovePhoto: (id: string) => void;
}

function formatFileSizeMb(bytes: number): string {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function BuilderStepUpload({
  photos,
  maxPhotos,
  errors,
  onAddPhotos,
  onRemovePhoto,
}: BuilderStepUploadProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const fileList = event.target.files;
    if (!fileList || fileList.length === 0) return;

    const incoming = Array.from(fileList);
    const { accepted, errors: nextErrors } = validatePhotoFiles(
      incoming,
      photos.length,
      maxPhotos,
    );
    onAddPhotos(accepted, nextErrors);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  const canUploadMore = photos.length < maxPhotos;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Step 3: Upload your photos
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
          Close up, clear photos in good light with faces and details in focus. If a photo is too
          dark or blurry, we&apos;ll tell you before creating your pages.
        </p>
      </div>

      <div className="rounded-2xl border-2 border-dashed border-border bg-surface-cream p-6 text-center">
        <input
          ref={inputRef}
          id="photo-upload-input"
          type="file"
          accept={PHOTO_UPLOAD_RULES.acceptedMimeTypes.join(",")}
          multiple={maxPhotos > 1}
          disabled={!canUploadMore}
          onChange={handleFileChange}
          className="sr-only"
        />
        <ImagePlus className="mx-auto h-9 w-9 text-foreground" aria-hidden="true" />
        <p className="mt-3 font-display text-base font-semibold text-foreground">
          {photos.length} of {maxPhotos} {maxPhotos === 1 ? "photo" : "photos"} selected
        </p>
        <p className="mt-1 text-xs text-muted-foreground">
          {PHOTO_UPLOAD_RULES.acceptedLabel} · up to {PHOTO_UPLOAD_RULES.maxFileSizeMb} MB each ·
          kept in your browser only for now
        </p>
        <label
          htmlFor="photo-upload-input"
          className={`mt-4 inline-flex cursor-pointer items-center justify-center rounded-full border-2 border-foreground bg-primary px-6 py-2.5 font-display text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 ${
            canUploadMore ? "" : "pointer-events-none opacity-50"
          }`}
        >
          {canUploadMore ? "Choose photos" : "Maximum photos reached"}
        </label>
      </div>

      {errors.length > 0 && (
        <div
          role="alert"
          className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive"
        >
          <ul className="list-disc space-y-1 pl-4">
            {errors.map((err, index) => (
              <li key={`${err}-${index}`}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {photos.length > 0 && (
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {photos.map((photo, index) => (
            <li
              key={photo.id}
              className="relative overflow-hidden rounded-xl border border-border bg-card"
            >
              <img
                src={photo.previewUrl}
                alt={`Uploaded photo ${index + 1}: ${photo.name}`}
                className="aspect-square w-full object-cover"
              />
              <button
                type="button"
                onClick={() => onRemovePhoto(photo.id)}
                aria-label={`Remove ${photo.name}`}
                className="absolute right-2 top-2 inline-flex h-7 w-7 items-center justify-center rounded-full border border-foreground bg-background text-foreground transition-colors hover:bg-destructive hover:text-destructive-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
              <div className="px-2.5 py-2">
                <p className="truncate text-xs font-semibold text-foreground">{photo.name}</p>
                <p className="text-[11px] text-muted-foreground">
                  {formatFileSizeMb(photo.sizeBytes)}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}