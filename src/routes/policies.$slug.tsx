import { createFileRoute } from "@tanstack/react-router";

import { POLICIES } from "@/content/policies";

export const Route = createFileRoute("/policies/$slug")({
  head: ({ params }) => {
    const policy = POLICIES.find((item) => item.slug === params.slug);
    const title = policy ? `${policy.title} — Crafty Aura` : "Policy — Crafty Aura";
    const description = policy?.summary ?? "Crafty Aura store policy draft.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: PolicyDetailPage,
});

function PolicyDetailPage() {
  const { slug } = Route.useParams();
  const policy = POLICIES.find((item) => item.slug === slug);

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">
        {policy?.title ?? "Policy"}
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        Full draft policy pages arrive in Milestone 6.
      </p>
    </section>
  );
}