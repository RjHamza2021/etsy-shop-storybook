import { Minus, Plus, ShoppingBag } from "lucide-react";

import { BOOK_SPECS, TIMING_RULES, formatUsd } from "@/content/rules";
import type { UploadedPhoto } from "@/lib/builder-validation";

interface BuilderStepSummaryProps {
  productName: string;
  formatLabel: string;
  pages: number;
  photos: readonly UploadedPhoto[];
  coverTitle: string;
  coverMessage: string;
  pageNotes: string;
  quantity: number;
  unitPriceUsd: number;
  totalPriceUsd: number;
  onQuantityChange: (nextQty: number) => void;
  onAddToCart: () => void;
}

export function BuilderStepSummary({
  productName,
  formatLabel,
  pages,
  photos,
  coverTitle,
  coverMessage,
  pageNotes,
  quantity,
  unitPriceUsd,
  totalPriceUsd,
  onQuantityChange,
  onAddToCart,
}: BuilderStepSummaryProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold text-foreground">
          Step 5: Review &amp; add to cart
        </h2>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Check your book details below. A design proof will be ready within{" "}
          {TIMING_RULES.proofWindow} for your approval before anything is finalised.
        </p>
      </div>

      <dl className="divide-y divide-border rounded-2xl border border-border bg-surface-cream px-5 py-2 text-sm">
        <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
          <dt className="text-muted-foreground">Theme / Occasion</dt>
          <dd className="font-semibold text-foreground">{productName}</dd>
        </div>
        <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
          <dt className="text-muted-foreground">Format &amp; Pages</dt>
          <dd className="font-semibold text-foreground">
            {formatLabel} · {pages} {pages === 1 ? "page" : "pages"}
          </dd>
        </div>
        <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
          <dt className="text-muted-foreground">Specs</dt>
          <dd className="font-semibold text-foreground">
            {BOOK_SPECS.sizeLabel} · {BOOK_SPECS.resolutionLabel}
          </dd>
        </div>
        <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
          <dt className="text-muted-foreground">Photos uploaded</dt>
          <dd className="font-semibold text-foreground">
            {photos.length} {photos.length === 1 ? "photo" : "photos"} (permission confirmed)
          </dd>
        </div>
        {coverTitle.trim() && (
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-muted-foreground">Cover title</dt>
            <dd className="font-semibold text-foreground">{coverTitle}</dd>
          </div>
        )}
        {coverMessage.trim() && (
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-muted-foreground">Cover message</dt>
            <dd className="max-w-md text-left font-medium text-foreground sm:text-right">
              {coverMessage}
            </dd>
          </div>
        )}
        {pageNotes.trim() && (
          <div className="flex flex-col justify-between gap-1 py-3 sm:flex-row">
            <dt className="text-muted-foreground">Page instructions</dt>
            <dd className="max-w-md text-left font-medium text-foreground sm:text-right">
              {pageNotes}
            </dd>
          </div>
        )}
      </dl>

      {photos.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {photos.map((photo, index) => (
            <img
              key={photo.id}
              src={photo.previewUrl}
              alt={`Summary thumbnail ${index + 1}: ${photo.name}`}
              className="h-14 w-14 rounded-lg border border-border object-cover"
            />
          ))}
        </div>
      )}

      <div className="flex flex-col justify-between gap-4 rounded-2xl border-2 border-foreground bg-card p-5 sm:flex-row sm:items-center">
        <div className="flex items-center gap-4">
          <span className="text-sm font-semibold text-foreground">Quantity</span>
          <div className="inline-flex items-center rounded-full border border-border bg-background">
            <button
              type="button"
              onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
              disabled={quantity <= 1}
              aria-label="Decrease quantity"
              className="p-2 text-foreground disabled:opacity-40"
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </button>
            <input
              type="number"
              min={1}
              max={99}
              aria-label="Quantity"
              value={quantity}
              onChange={(e) => {
                const parsed = Number.parseInt(e.target.value, 10);
                if (Number.isFinite(parsed) && parsed >= 1) {
                  onQuantityChange(Math.min(99, parsed));
                }
              }}
              className="w-12 bg-transparent text-center text-sm font-semibold text-foreground focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onQuantityChange(Math.min(99, quantity + 1))}
              aria-label="Increase quantity"
              className="p-2 text-foreground"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <p className="text-xs text-muted-foreground">
            {formatUsd(unitPriceUsd)} each (placeholder price)
          </p>
          <p className="font-display text-2xl font-bold text-foreground">
            {formatUsd(totalPriceUsd)}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onAddToCart}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full border-2 border-foreground bg-primary px-7 py-3.5 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
        <span>Add to cart — {formatUsd(totalPriceUsd)}</span>
      </button>
    </div>
  );
}