import { Link } from "@tanstack/react-router";

import {
  BOOK_SPECS,
  FORMAT_OPTIONS,
  PAGE_COUNTS,
  SINGLE_COLORING_PAGE_PRICE_USD,
  TIMING_RULES,
  calculateBookUnitPriceUsd,
  formatUsd,
} from "@/content/rules";

export function HomePricingSection() {
  return (
    <section aria-labelledby="pricing-heading" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2 id="pricing-heading" className="font-display text-3xl font-bold text-foreground sm:text-4xl">
            Simple pricing by format and pages
          </h2>
          <p className="mt-3 text-base text-muted-foreground">
            Every book is formatted to {BOOK_SPECS.sizeLabel} at {BOOK_SPECS.resolutionLabel}.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {FORMAT_OPTIONS.map((format) => {
            const minPrice = calculateBookUnitPriceUsd(format.id, 12);
            const maxPrice = calculateBookUnitPriceUsd(format.id, 48);
            const isFeatured = format.id === "coil-spiral";

            return (
              <div
                key={format.id}
                className={`flex flex-col rounded-2xl border-2 bg-card p-6 ${
                  isFeatured ? "border-foreground shadow-sm" : "border-border"
                }`}
              >
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {format.label}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {format.description}
                </p>
                <p className="mt-5 font-display text-2xl font-bold text-foreground">
                  {formatUsd(minPrice)} – {formatUsd(maxPrice)}
                </p>

                <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                  {PAGE_COUNTS.map((pages) => (
                    <div key={pages} className="flex items-center justify-between">
                      <dt className="text-muted-foreground">{pages} pages</dt>
                      <dd className="font-semibold text-foreground">
                        {formatUsd(calculateBookUnitPriceUsd(format.id, pages))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-surface-cream p-6 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              Just want one page? Single Coloring Page — {formatUsd(SINGLE_COLORING_PAGE_PRICE_USD)}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Turn a single favourite photo into a {BOOK_SPECS.sizeLabel}, {BOOK_SPECS.resolutionLabel}{" "}
              coloring page.
            </p>
          </div>
          <Link
            to="/create"
            className="inline-flex shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-primary px-6 py-2.5 font-display text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
          >
            Create Your Book
          </Link>
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Placeholder pricing shown until live store checkout launches. {TIMING_RULES.deliveryNotice}.
          Printed books dispatch from the {TIMING_RULES.dispatchOrigin}.
        </p>
      </div>
    </section>
  );
}