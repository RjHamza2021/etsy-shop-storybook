import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useState } from "react";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { FORMAT_OPTIONS, TIMING_RULES, formatUsd } from "@/content/rules";
import { submitOrder, type SubmitOrderResult } from "@/lib/api";
import { useCart } from "@/lib/cart-context";

function getFormatLabel(formatId: string): string {
  return FORMAT_OPTIONS.find((item) => item.id === formatId)?.label ?? formatId;
}

export function CartDrawer() {
  const { items, isOpen, setCartOpen, updateQuantity, removeItem, subtotalUsd, totalCount } =
    useCart();
  const [submitting, setSubmitting] = useState(false);
  const [checkoutResult, setCheckoutResult] = useState<SubmitOrderResult | null>(null);

  async function handleCheckout() {
    if (items.length === 0 || submitting) return;
    setSubmitting(true);
    try {
      const result = await submitOrder({
        items: items.map(({ id: _id, ...lineItem }) => lineItem),
        consentConfirmed: true,
      });
      setCheckoutResult(result);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Sheet
      open={isOpen}
      onOpenChange={(open) => {
        setCartOpen(open);
        if (!open) setCheckoutResult(null);
      }}
    >
      <SheetContent side="right" className="flex w-full flex-col bg-background sm:max-w-md">
        <SheetHeader className="border-b border-border pb-4 text-left">
          <SheetTitle className="flex items-center gap-2 font-display text-2xl text-foreground">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            <span>Your Cart ({totalCount})</span>
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Placeholder pricing shown. {TIMING_RULES.deliveryNotice}.
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-surface-cream p-8 text-center">
              <ShoppingBag className="h-8 w-8 text-muted-foreground" aria-hidden="true" />
              <p className="mt-3 font-display text-base font-semibold text-foreground">
                Your cart is empty
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Finish the 5-step builder to add a custom coloring book.
              </p>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="rounded-2xl border border-border bg-card p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-base font-semibold text-foreground">
                        {item.productName}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground">
                        {getFormatLabel(item.formatId)} · {item.pages}{" "}
                        {item.pages === 1 ? "page" : "pages"} · {item.photoCount}{" "}
                        {item.photoCount === 1 ? "photo" : "photos"}
                      </p>
                      {item.coverTitle && (
                        <p className="mt-1 text-xs text-foreground">
                          Cover: <span className="font-semibold">{item.coverTitle}</span>
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remove ${item.productName} from cart`}
                      className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-surface-cream hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                    <div className="inline-flex items-center rounded-full border border-border bg-background">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity <= 1}
                        aria-label={`Decrease quantity of ${item.productName}`}
                        className="p-1.5 text-foreground disabled:opacity-40"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-7 text-center text-xs font-semibold text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        aria-label={`Increase quantity of ${item.productName}`}
                        className="p-1.5 text-foreground"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="font-display text-sm font-bold text-foreground">
                      {formatUsd(Number((item.unitPriceUsd * item.quantity).toFixed(2)))}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-border pt-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">Estimated subtotal</span>
              <span className="font-display text-xl font-bold text-foreground">
                {formatUsd(subtotalUsd)}
              </span>
            </div>

            {checkoutResult && (
              <div
                role="status"
                className="mt-3 rounded-xl border border-foreground/30 bg-surface-cream p-3 text-xs text-foreground"
              >
                <p className="font-semibold">{checkoutResult.message}</p>
                <p className="mt-0.5 text-muted-foreground">
                  Draft reference: {checkoutResult.referenceId}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleCheckout}
              disabled={submitting}
              className="mt-4 inline-flex w-full items-center justify-center rounded-full border-2 border-foreground bg-primary px-6 py-3 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              {submitting ? "Preparing draft..." : "Checkout coming soon"}
            </button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}