import { Link } from "@tanstack/react-router";
import { ArrowRight, X } from "lucide-react";
import { useEffect, useState } from "react";

import { PRODUCTS } from "@/content/products";
import { deleteDraft, listDrafts, type BookDraft } from "@/lib/drafts";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

/** Shows books this browser started but didn't finish. Hidden when there are none. */
export function ContinueWhereYouLeftOff() {
  const [drafts, setDrafts] = useState<BookDraft[]>([]);

  useEffect(() => {
    setDrafts(listDrafts());
  }, []);

  if (drafts.length === 0) return null;

  return (
    <section aria-labelledby="continue-heading" className="bg-background py-12">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <h2
          id="continue-heading"
          className="font-display text-2xl font-bold text-foreground sm:text-3xl"
        >
          Continue where you left off
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          We&apos;ve saved your books here so you can pick up where you stopped.
        </p>
        <ul className="mt-5 space-y-3">
          {drafts.map((draft) => {
            const product = PRODUCTS.find((p) => p.slug === draft.slug);
            const isSingle = Boolean(product?.isSinglePage);
            const title = draft.coverTitle.trim() || `${product?.name ?? "My"} Coloring Book`;
            const thumb = draft.photos[0]?.dataUrl;
            return (
              <li
                key={draft.id}
                className="relative flex items-center gap-4 rounded-2xl border border-border bg-card p-3 pr-12"
              >
                <Link
                  to="/create"
                  search={{ draft: draft.id }}
                  className="flex min-w-0 flex-1 items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {thumb ? (
                    <img
                      src={thumb}
                      alt=""
                      className="h-16 w-16 shrink-0 rounded-xl border border-border object-cover"
                    />
                  ) : null}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-base font-semibold text-foreground">
                      {title}
                    </span>
                    <span className="block text-xs text-muted-foreground">
                      {isSingle ? 1 : draft.pages} {isSingle ? "page" : "pages"} · Updated{" "}
                      {formatDate(draft.updatedAt)}
                    </span>
                  </span>
                  <span className="hidden rounded-full border border-border px-3 py-1 text-xs font-semibold text-foreground sm:inline">
                    Draft
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  aria-label={`Remove saved book ${title}`}
                  onClick={() => {
                    deleteDraft(draft.id);
                    setDrafts(listDrafts());
                  }}
                  className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
