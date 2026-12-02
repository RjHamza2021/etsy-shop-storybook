import { createFileRoute, Link } from "@tanstack/react-router";

import logoAsset from "@/assets/crafty-aura-logo.webp.asset.json";
import { BrandFlower } from "@/components/BrandFlower";
import { ReviewsSection } from "@/components/ReviewsSection";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crafty Aura — Turn Your Photos Into a Personalised Coloring Book" },
      {
        name: "description",
        content:
          "Personalised digital PDF and printed coloring books made from your favourite photos for kids and adults.",
      },
      { property: "og:title", content: "Crafty Aura — Personalised Coloring Books" },
      {
        property: "og:description",
        content:
          "Turn your favourite photos into a custom digital or printed coloring book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <section className="bg-surface-cream py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-1.5 text-sm font-semibold text-foreground">
            <BrandFlower tone="coral" className="h-4 w-4" />
            <span>Personalised Coloring Books for Kids &amp; Adults</span>
            <BrandFlower tone="sky" className="h-4 w-4" />
          </div>
          <div className="mx-auto mb-6 flex justify-center">
            <img
              src={logoAsset.url}
              alt="Crafty Aura"
              width={88}
              height={88}
              className="h-22 w-22 rounded-2xl border-2 border-foreground object-cover shadow-sm"
            />
          </div>
          <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Turn your photos into a coloring book
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Foundation ready — brand tokens, header, footer, routing, local content files, and API
            adapter are wired up. The full Home page sections are next in Milestone 2.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/create"
              className="inline-flex items-center justify-center rounded-full border-2 border-foreground bg-primary px-7 py-3 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
            >
              Create Your Book
            </Link>
            <Link
              to="/occasions"
              className="inline-flex items-center justify-center rounded-full border-2 border-foreground bg-card px-7 py-3 font-display text-base font-semibold text-foreground transition-colors hover:bg-muted"
            >
              Browse Occasions
            </Link>
          </div>
        </div>
      </section>
      <ReviewsSection />
    </>
  );
}
