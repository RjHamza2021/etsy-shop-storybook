import { Star } from "lucide-react";

import { REVIEWS, REVIEWS_SOURCE } from "@/content/reviews";

/**
 * Hidden by design until reviews are added to src/content/reviews.ts.
 */
export function ReviewsSection() {
  if (REVIEWS.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="reviews-heading" className="bg-background py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="text-center">
          <h2
            id="reviews-heading"
            className="font-display text-3xl font-bold text-foreground sm:text-4xl"
          >
            Customer reviews
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Reviews from our shop on Etsy.{" "}
            <a
              href={REVIEWS_SOURCE.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4"
            >
              See {REVIEWS_SOURCE.label}
            </a>
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <article
              key={review.id}
              className="rounded-2xl border border-border bg-card p-6 text-card-foreground"
            >
              <div
                className="flex gap-0.5"
                role="img"
                aria-label={`${review.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${
                      i < review.rating ? "fill-primary text-primary" : "text-border"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <p className="mt-3 text-sm leading-relaxed text-foreground">“{review.quote}”</p>
              <p className="mt-4 text-xs font-semibold text-muted-foreground">
                {review.author} · {review.date}
                {review.occasion ? ` · ${review.occasion}` : ""}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
