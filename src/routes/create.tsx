import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/create")({
  head: () => ({
    meta: [
      { title: "Create Your Book — Crafty Aura" },
      {
        name: "description",
        content: "Build your personalised digital or printed coloring book step by step.",
      },
      { property: "og:title", content: "Create Your Book — Crafty Aura" },
      {
        property: "og:description",
        content: "Build your personalised digital or printed coloring book step by step.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CreateBookPage,
});

function CreateBookPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">Create Your Book</h1>
      <p className="mt-3 text-base text-muted-foreground">
        The 5-step custom coloring book builder will be built in Milestone 3.
      </p>
    </section>
  );
}