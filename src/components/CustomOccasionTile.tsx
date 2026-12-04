import { Link } from "@tanstack/react-router";
import { ArrowRight, PencilLine } from "lucide-react";

import { Button } from "@/components/ui/button";
import { CUSTOM_OCCASION_SLUG } from "@/content/occasion-prompts";

export function CustomOccasionTile({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;

  return (
    <Button
      asChild
      variant="outline"
      className="group h-auto min-w-0 flex-col items-start justify-between whitespace-normal rounded-2xl border-dashed border-accent-coral bg-card p-6 text-left shadow-none hover:border-foreground hover:bg-card"
    >
      <Link to="/create" search={{ theme: CUSTOM_OCCASION_SLUG }}>
        <div>
          <span className="flex items-center gap-2 text-xs font-semibold text-accent-coral">
            <PencilLine aria-hidden="true" />
            Your own idea
          </span>
          <Heading className="mt-2 font-display text-xl font-semibold text-foreground group-hover:text-accent-coral">
            Add your own prompt/occasion
          </Heading>
          <p className="mt-2 text-sm font-normal leading-relaxed text-muted-foreground">
            A special milestone, a favourite memory, or something entirely your own.
          </p>
        </div>
        <span className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-foreground">
          Create your own book
          <ArrowRight aria-hidden="true" />
        </span>
      </Link>
    </Button>
  );
}