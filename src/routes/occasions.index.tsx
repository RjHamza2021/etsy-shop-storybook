import { createFileRoute } from "@tanstack/react-router";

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
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">Occasions</h1>
      <p className="mt-3 text-base text-muted-foreground">
        Personalised coloring books for kids and adults. Theme pages arrive in Milestone 4.
      </p>
    </section>
  );
}