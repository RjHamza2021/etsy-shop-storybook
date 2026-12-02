import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Crafty Aura" },
      {
        name: "description",
        content: "Get in touch with Crafty Aura about your personalised coloring book.",
      },
      { property: "og:title", content: "Contact — Crafty Aura" },
      {
        property: "og:description",
        content: "Get in touch with Crafty Aura about your personalised coloring book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">Contact</h1>
      <p className="mt-3 text-base text-muted-foreground">
        Reach us at{" "}
        <a href="mailto:craftyaura.com@gmail.com" className="font-semibold underline">
          craftyaura.com@gmail.com
        </a>
        . The full contact page arrives in Milestone 5.
      </p>
    </section>
  );
}