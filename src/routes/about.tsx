import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Crafty Aura" },
      {
        name: "description",
        content: "About Crafty Aura personalised digital and printed coloring books.",
      },
      { property: "og:title", content: "About — Crafty Aura" },
      {
        property: "og:description",
        content: "About Crafty Aura personalised digital and printed coloring books.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">About Crafty Aura</h1>
      <p className="mt-3 text-base text-muted-foreground">
        The About page arrives in Milestone 5.
      </p>
    </section>
  );
}