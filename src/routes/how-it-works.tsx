import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works & FAQ — Crafty Aura" },
      {
        name: "description",
        content: "Learn how Crafty Aura turns your photos into a personalised coloring book.",
      },
      { property: "og:title", content: "How It Works & FAQ — Crafty Aura" },
      {
        property: "og:description",
        content: "Learn how Crafty Aura turns your photos into a personalised coloring book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorksPage,
});

function HowItWorksPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">How It Works &amp; FAQ</h1>
      <p className="mt-3 text-base text-muted-foreground">
        Full process guide and frequently asked questions arrive in Milestone 5.
      </p>
    </section>
  );
}