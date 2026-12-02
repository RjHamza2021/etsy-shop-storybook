import { Checkbox } from "@/components/ui/checkbox";
import { COVER_TEXT_MAX_LENGTH } from "@/content/rules";

interface BuilderStepDetailsProps {
  coverTitle: string;
  coverMessage: string;
  pageNotes: string;
  consentConfirmed: boolean;
  error: string | null;
  onCoverTitleChange: (value: string) => void;
  onCoverMessageChange: (value: string) => void;
  onPageNotesChange: (value: string) => void;
  onConsentChange: (checked: boolean) => void;
}

export function BuilderStepDetails({
  coverTitle,
  coverMessage,
  pageNotes,
  consentConfirmed,
  error,
  onCoverTitleChange,
  onCoverMessageChange,
  onPageNotesChange,
  onConsentChange,
}: BuilderStepDetailsProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Step 4: Cover text &amp; page instructions
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Add a cover title, special message, and any notes to help us personalise your pages.
        </p>
      </div>

      <div className="space-y-5">
        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="cover-title" className="text-sm font-semibold text-foreground">
              Cover title
            </label>
            <span className="text-xs text-muted-foreground">
              {coverTitle.length} / {COVER_TEXT_MAX_LENGTH}
            </span>
          </div>
          <input
            id="cover-title"
            type="text"
            maxLength={COVER_TEXT_MAX_LENGTH}
            value={coverTitle}
            onChange={(e) => onCoverTitleChange(e.target.value)}
            placeholder="e.g. Mia's 5th Birthday Coloring Book"
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        </div>

        <div>
          <div className="flex items-baseline justify-between gap-2">
            <label htmlFor="cover-message" className="text-sm font-semibold text-foreground">
              Cover message (child&apos;s name, dates, special messages)
            </label>
            <span className="text-xs font-semibold text-muted-foreground">
              {coverMessage.length} / {COVER_TEXT_MAX_LENGTH}
            </span>
          </div>
          <textarea
            id="cover-message"
            rows={3}
            maxLength={COVER_TEXT_MAX_LENGTH}
            value={coverMessage}
            onChange={(e) => onCoverMessageChange(e.target.value)}
            placeholder="e.g. Happy 5th Birthday Mia! May 2026 — Love, Mom & Dad"
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        </div>

        <div>
          <label htmlFor="page-notes" className="block text-sm font-semibold text-foreground">
            Page instructions (optional)
          </label>
          <textarea
            id="page-notes"
            rows={3}
            value={pageNotes}
            onChange={(e) => onPageNotesChange(e.target.value)}
            placeholder="Names, dates, photo order, or special messages for specific pages"
            className="mt-1.5 w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          />
        </div>

        <div className="rounded-2xl border border-border bg-surface-cream p-4">
          <div className="flex items-start gap-3">
            <Checkbox
              id="photo-consent"
              checked={consentConfirmed}
              onCheckedChange={(checked) => onConsentChange(checked === true)}
              className="mt-0.5"
            />
            <label
              htmlFor="photo-consent"
              className="cursor-pointer text-sm font-semibold leading-snug text-foreground"
            >
              I have the right to use these photos and permission from the people in them.{" "}
              <span className="text-destructive" aria-hidden="true">
                *
              </span>
            </label>
          </div>
        </div>

        {error && (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}