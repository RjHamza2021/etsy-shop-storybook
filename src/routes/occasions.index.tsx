import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

import { BrandFlower } from "@/components/BrandFlower";
import { CustomOccasionTile } from "@/components/CustomOccasionTile";
import { PRODUCTS } from "@/content/products";
import { BOOK_SPECS, TIMING_RULES, formatUsd } from "@/content/rules";

export const Route = createFileRoute("/occasions/")({
  head: () => ({
    meta: [
      { title: "Occasions — Crafty Aura" },
      {
        name: "description",
        content: "Explore personalised coloring book themes for kids and adults.",
      },
      { property: "og:title", content: "Occasions — Crafty Aura" },
      {
        property: "og:description",
        content: "Explore personalised coloring book themes for kids and adults.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: OccasionsIndexPage,
});

function OccasionsIndexPage() {
  return (
    <>
      <section className="bg-surface-cream py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-semibold text-foreground sm:text-sm">
              <BrandFlower tone="coral" className="h-4 w-4" />
              <span>Coloring Books for Kids &amp; Adults</span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Occasions &amp; Themes
            </h1>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
              We create personalised digital PDF and printed coloring books for both kids and
              adults. Pick an occasion to see details or jump straight into the builder with your
              theme pre-selected.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((product) => (
              <article
                key={product.slug}
                className="flex flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-muted-foreground">
                    <span>{product.audience}</span>
                    <span>From {formatUsd(product.startingPriceUsd)}</span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-semibold text-foreground">
                    <Link
                      to="/occasions/$slug"
                      params={{ slug: product.slug }}
                      className="hover:text-accent-coral focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                      {product.name}
                    </Link>
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {product.shortDescription}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                  <Link
                    to="/occasions/$slug"
                    params={{ slug: product.slug }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-accent-coral"
                  >
                    <span>Theme details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/create"
                    search={{ theme: product.slug }}
                    className="inline-flex items-center gap-1.5 rounded-full border-2 border-foreground bg-primary px-4 py-1.5 font-display text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <span>Create this book</span>
                  </Link>
                </div>
              </article>
            ))}
            <CustomOccasionTile headingLevel="h2" />
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            All books are formatted to {BOOK_SPECS.sizeLabel} at {BOOK_SPECS.resolutionLabel}.
            Placeholder pricing shown. {TIMING_RULES.deliveryNotice}.
          </p>
        </div>
      </section>
    </>
  );
}