import { createFileRoute } from "@tanstack/react-router";

import { PRODUCTS } from "@/content/products";

export const Route = createFileRoute("/occasions/$slug")({
  head: ({ params }) => {
    const product = PRODUCTS.find((item) => item.slug === params.slug);
    const title = product ? `${product.name} Coloring Book — Crafty Aura` : "Occasion — Crafty Aura";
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
      ],
    };
  },
  component: OccasionDetailPage,
});

function OccasionDetailPage() {
  const { slug } = Route.useParams();
  const product = PRODUCTS.find((item) => item.slug === slug);

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">
        {product?.name ?? "Occasion"}
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        {product?.shortDescription ?? "Theme details arrive in Milestone 4."}
      </p>
    </section>
  );
}