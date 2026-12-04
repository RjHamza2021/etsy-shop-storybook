import { Link, createFileRoute } from "@tanstack/react-router";

import { POLICIES } from "@/content/policies";

export const Route = createFileRoute("/policies/$slug")({
  head: ({ params }) => {
    const policy = POLICIES.find((item) => item.slug === params.slug);
    const title = policy ? `${policy.title} — Crafty Aura` : "Policy — Crafty Aura";
    const description = policy?.summary ?? "Crafty Aura store policy.";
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

/**
 * Turns a section body into paragraphs and bullet lists.
 * Blank lines separate paragraphs. Lines starting with "- " become bullet points.
 */
function PolicyBody({ body }: { body: string }) {
  const blocks = body.split("\n\n").map((block) => block.split("\n"));
  return (
    <div className="mt-2 space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
      {blocks.map((lines, blockIndex) => {
        const intro: string[] = [];
        const bullets: string[] = [];
        for (const line of lines) {
          if (line.startsWith("- ")) bullets.push(line.slice(2));
          else intro.push(line);
        }
        return (
          <div key={blockIndex} className="space-y-2">
            {intro.length > 0 && <p>{intro.join(" ")}</p>}
            {bullets.length > 0 && (
              <ul className="list-disc space-y-1 pl-5">
                {bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          </div>
        );
      })}
    </div>
  );
}

function PolicyDetailPage() {
  const { slug } = Route.useParams();
  const policy = POLICIES.find((item) => item.slug === slug);

  if (!policy) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
        <h1 className="font-display text-4xl font-bold text-foreground">Policy not found</h1>
        <p className="mt-3 text-base text-muted-foreground">
          We couldn&apos;t find that policy. Choose one below.
        </p>
        <ul className="mt-4 space-y-1">
          {POLICIES.map((item) => (
            <li key={item.slug}>
              <Link
                to="/policies/$slug"
                params={{ slug: item.slug }}
                className="font-semibold text-foreground underline"
              >
                {item.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <p className="inline-flex rounded-full border border-border bg-surface-cream px-3 py-1 text-xs font-semibold text-muted-foreground">
        {policy.statusLabel}
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold text-foreground">{policy.title}</h1>
      <p className="mt-3 text-base text-muted-foreground">{policy.summary}</p>
      <p className="mt-1 text-xs text-muted-foreground">Last updated: {policy.lastUpdated}</p>

      <div className="mt-10 space-y-8">
        {policy.sections.map((section) => (
          <div key={section.heading}>
            <h2 className="font-display text-xl font-bold text-foreground">{section.heading}</h2>
            <PolicyBody body={section.body} />
          </div>
        ))}
      </div>

      <nav
        aria-label="Other policies"
        className="mt-12 border-t border-border pt-6 text-sm text-muted-foreground"
      >
        <p className="font-semibold text-foreground">Other policies</p>
        <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {POLICIES.filter((item) => item.slug !== policy.slug).map((item) => (
            <li key={item.slug}>
              <Link
                to="/policies/$slug"
                params={{ slug: item.slug }}
                className="font-semibold text-foreground underline underline-offset-4"
              >
                {item.title}
              </Link>
            </li>
          ))}
          <li>
            <Link to="/contact" className="font-semibold text-foreground underline underline-offset-4">
              Contact us
            </Link>
          </li>
        </ul>
      </nav>
    </section>
  );
}
