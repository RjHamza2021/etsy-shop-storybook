import { Check, Minus, Plus } from "lucide-react";
import { useState } from "react";

import { BookCover } from "@/components/create/BookCover";
import { Checkbox } from "@/components/ui/checkbox";
import { BOOK_SPECS, TIMING_RULES, formatUsd } from "@/content/rules";

const FINAL_CHECKS = [
  "Front cover looks right",
  "Title is correct",
  "Every page looks great",
] as const;

interface CheckoutStepProps {
  occasionName: string;
  formatLabel: string;
  isDigital: boolean;
  pages: number;
  quantity: number;
  unitPriceUsd: number;
  totalPriceUsd: number;
  coverPhotoUrl: string | undefined;
  coverTitle: string;
  coverMessage: string;
  onQuantityChange: (next: number) => void;
  onBack: () => void;
  onAddToCart: () => void;
}

export function CheckoutStep({
  occasionName,
  formatLabel,
  isDigital,
  pages,
  quantity,
  unitPriceUsd,
  totalPriceUsd,
  coverPhotoUrl,
  coverTitle,
  coverMessage,
  onQuantityChange,
  onBack,
  onAddToCart,
}: CheckoutStepProps) {
  const [checked, setChecked] = useState<boolean[]>(FINAL_CHECKS.map(() => false));
  const [added, setAdded] = useState(false);
  const allChecked = checked.every(Boolean);

  return (
    <div className="space-y-8">
      <h2 className="text-center font-display text-2xl font-bold text-foreground">Order summary</h2>

      <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface-cream p-5 text-sm">
        <dl className="space-y-2">
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Occasion</dt>
            <dd className="font-semibold text-foreground">{occasionName}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Order type</dt>
            <dd className="font-semibold text-foreground">{formatLabel}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Pages</dt>
            <dd className="font-semibold text-foreground">{pages}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-muted-foreground">Price each (placeholder)</dt>
            <dd className="font-semibold text-foreground">{formatUsd(unitPriceUsd)}</dd>
          </div>
          <div className="flex items-center justify-between gap-4">
            <dt className="text-muted-foreground">Quantity</dt>
            <dd className="inline-flex items-center rounded-full border border-border bg-card">
              <button
                type="button"
                onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
                className="p-2 text-foreground disabled:opacity-40"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="min-w-8 text-center font-semibold text-foreground">{quantity}</span>
              <button
                type="button"
                onClick={() => onQuantityChange(quantity + 1)}
                aria-label="Increase quantity"
                className="p-2 text-foreground"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-t border-border pt-3">
            <dt className="font-semibold text-foreground">Subtotal</dt>
            <dd className="font-display text-lg font-bold text-foreground">
              {formatUsd(totalPriceUsd)}
            </dd>
          </div>
        </dl>
        <p className="mt-2 text-xs text-muted-foreground">
          Shipping and taxes are shown at checkout. {TIMING_RULES.deliveryNotice}.
        </p>
        <ul className="mt-4 space-y-1.5 border-t border-border pt-4 text-xs text-foreground">
          {[
            `${BOOK_SPECS.sizeLabel}, ${BOOK_SPECS.resolutionLabel}`,
            isDigital
              ? "Final PDF sent after you approve your proof"
              : `Printed copy arrives about ${TIMING_RULES.printedDeliveryWindow}`,
            `Design proof ready within ${TIMING_RULES.proofWindow}`,
            "Custom orders can't be cancelled once work begins",
          ].map((line) => (
            <li key={line} className="flex items-start gap-2">
              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="text-center">
        <h3 className="font-display text-xl font-bold text-foreground">Take a final look</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Please check the details below before you add this book to your basket.
        </p>
        <div className="mt-4 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {FINAL_CHECKS.map((label, index) => (
            <label
              key={label}
              className="flex cursor-pointer items-center gap-2 text-sm text-foreground"
            >
              <Checkbox
                checked={checked[index] === true}
                onCheckedChange={(value) =>
                  setChecked((prev) => prev.map((item, i) => (i === index ? value === true : item)))
                }
              />
              {label}
            </label>
          ))}
        </div>
      </div>

      <div className="mx-auto aspect-[8.5/11] w-full max-w-xs overflow-hidden rounded-2xl border-2 border-foreground shadow-sm">
        <BookCover
          photoUrl={coverPhotoUrl}
          title={coverTitle.trim() || `${occasionName} Coloring Book`}
          message={coverMessage}
        />
      </div>

      <div className="mx-auto max-w-lg space-y-3 text-center">
        {added && (
          <p role="status" className="text-sm font-semibold text-foreground">
            Added to your basket. Open the basket to continue.
          </p>
        )}
        <button
          type="button"
          disabled={!allChecked}
          onClick={() => {
            onAddToCart();
            setAdded(true);
          }}
          className="w-full rounded-full border-2 border-foreground bg-primary px-6 py-3.5 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Add to basket — {formatUsd(totalPriceUsd)}
        </button>
        {!allChecked && (
          <p className="text-xs text-muted-foreground">Tick all three checks to continue.</p>
        )}
        <button
          type="button"
          onClick={onBack}
          className="text-sm font-semibold text-foreground underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          Back to preview
        </button>
      </div>
    </div>
  );
}
