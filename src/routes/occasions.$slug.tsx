import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { BrandFlower } from "@/components/BrandFlower";
import { PRODUCTS } from "@/content/products";
import {
  BOOK_SPECS,
  FORMAT_OPTIONS,
  PAGE_COUNTS,
  PHOTO_UPLOAD_RULES,
  SINGLE_COLORING_PAGE_PRICE_USD,
  TIMING_RULES,
  calculateBookUnitPriceUsd,
  formatUsd,
} from "@/content/rules";

export const Route = createFileRoute("/occasions/$slug")({
  head: ({ params }) => {
    const product = PRODUCTS.find((item) => item.slug === params.slug);
    const title = product
      ? `${product.name} — Crafty Aura`
      : "Occasion Not Found — Crafty Aura";
    const description =
      product?.shortDescription ?? "Personalised coloring books for kids and adults.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(product ? [] : [{ name: "robots", content: "noindex" }]),
      ],
    };
  },
  component: OccasionDetailPage,
});

function OccasionDetailPage() {
  const { slug } = Route.useParams();
  const product = PRODUCTS.find((item) => item.slug === slug);

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-foreground">Occasion not found</h1>
        <p className="mt-3 text-base text-muted-foreground">
          We couldn&apos;t find that coloring book theme. Browse all occasions to pick one.
        </p>
        <div className="mt-6">
          <Link
            to="/occasions"
            className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-primary px-6 py-2.5 font-display text-sm font-semibold text-primary-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>View all occasions</span>
          </Link>
        </div>
      </section>
    );
  }

  const isSinglePage = Boolean(product.isSinglePage);
  const otherOccasions = PRODUCTS.filter((item) => item.slug !== product.slug).slice(0, 3);

  return (
    <>
      <section className="bg-surface-cream py-14 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <Link
            to="/occasions"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All occasions</span>
          </Link>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-semibold text-foreground sm:text-sm">
              <BrandFlower tone="sky" className="h-4 w-4" />
              <span>{product.audience} · Coloring Books for Kids &amp; Adults</span>
            </div>
            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
              {product.shortDescription}
            </p>
            <div className="mt-7">
              <Link
                to="/create"
                search={{ theme: product.slug }}
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-primary px-7 py-3.5 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span>Create this book</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background py-14 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 sm:px-6 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold text-foreground">
              {isSinglePage ? "Format & pricing" : "Available formats & pricing"}
            </h2>

            {isSinglePage ? (
              <div className="rounded-2xl border-2 border-foreground bg-card p-6">
                <p className="font-display text-lg font-semibold text-foreground">
                  Digital File (1 coloring page) — {formatUsd(SINGLE_COLORING_PAGE_PRICE_USD)}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Send 1 clear, well-lit photo and receive a custom {BOOK_SPECS.sizeLabel},{" "}
                  {BOOK_SPECS.resolutionLabel} print-ready PDF after you approve your design proof.
                </p>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-3">
                {FORMAT_OPTIONS.map((format) => (
                  <div
                    key={format.id}
                    className="rounded-2xl border border-border bg-card p-4"
                  >
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {format.shortLabel}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">{format.description}</p>
                    <p className="mt-3 font-display text-sm font-bold text-foreground">
                      From {formatUsd(calculateBookUnitPriceUsd(format.id, 12))}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <p className="text-xs text-muted-foreground">
              Placeholder pricing shown until live store checkout launches.{" "}
              {isSinglePage
                ? "Single page delivered as a digital PDF."
                : `Available in ${PAGE_COUNTS.join(", ")} pages.`}
            </p>
          </div>

          <aside className="rounded-2xl border border-border bg-surface-cream p-6 lg:col-span-5">
            <h2 className="font-display text-xl font-semibold text-foreground">
              Specs &amp; timing
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>
                <strong className="text-foreground">Page specs:</strong> {BOOK_SPECS.sizeLabel} at{" "}
                {BOOK_SPECS.resolutionLabel}
              </li>
              <li>
                <strong className="text-foreground">Photos:</strong>{" "}
                {isSinglePage
                  ? `1 photo (${PHOTO_UPLOAD_RULES.acceptedLabel}, max ${PHOTO_UPLOAD_RULES.maxFileSizeMb} MB)`
                  : `Up to ${PHOTO_UPLOAD_RULES.maxPhotos} photos (${PHOTO_UPLOAD_RULES.acceptedLabel}, max ${PHOTO_UPLOAD_RULES.maxFileSizeMb} MB each)`}
              </li>
              <li>
                <strong className="text-foreground">Design proof:</strong> Ready within{" "}
                {TIMING_RULES.proofWindow}; nothing is finalised until you approve it.
              </li>
              <li>
                <strong className="text-foreground">Delivery:</strong> Printed books take about{" "}
                {TIMING_RULES.printedDeliveryWindow} and dispatch from the{" "}
                {TIMING_RULES.dispatchOrigin}. {TIMING_RULES.deliveryNotice}.
              </li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="bg-surface-cream py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <h2 className="font-display text-2xl font-bold text-foreground">
            Explore other occasions
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {otherOccasions.map((item) => (
              <Link
                key={item.slug}
                to="/occasions/$slug"
                params={{ slug: item.slug }}
                className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground"
              >
                <p className="text-xs font-semibold text-muted-foreground">{item.audience}</p>
                <h3 className="mt-1 font-display text-base font-semibold text-foreground">
                  {item.name}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                  {item.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}