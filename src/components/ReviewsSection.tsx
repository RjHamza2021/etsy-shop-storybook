import { REVIEWS } from "@/content/reviews";

/**
 * Hidden by design until real customer reviews are added to src/content/reviews.ts.
 */
export function ReviewsSection() {
  if (REVIEWS.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="reviews-heading" className="py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 id="reviews-heading" className="font-display text-3xl font-semibold text-foreground">
          Customer Reviews
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-border bg-card p-6 text-card-foreground"
            >
              <p className="text-sm leading-relaxed text-foreground">"{review.quote}"</p>
              <p className="mt-4 text-xs font-semibold text-muted-foreground">
                {review.author}
                {review.occasion ? ` · ${review.occasion}` : ""}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}