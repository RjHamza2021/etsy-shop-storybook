import { Link } from "@tanstack/react-router";

import logoAsset from "@/assets/crafty-aura-logo.webp.asset.json";
import { BrandFlower } from "@/components/BrandFlower";

const EXPLORE_LINKS = [
  { label: "Create Your Book", to: "/create" },
  { label: "Occasions", to: "/occasions" },
  { label: "How It Works & FAQ", to: "/how-it-works" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
] as const;

const POLICY_LINKS = [
  { label: "Shipping & Delivery", slug: "shipping" },
  { label: "Returns & Cancellations", slug: "returns" },
  { label: "Privacy Policy", slug: "privacy" },
  { label: "Terms of Service", slug: "terms" },
] as const;

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-surface-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-3">
          <Link to="/" className="inline-flex items-center gap-3">
            <img
              src={logoAsset.url}
              alt="Crafty Aura logo"
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl border-2 border-foreground object-cover"
            />
            <span className="font-display text-xl font-semibold text-foreground">Crafty Aura</span>
          </Link>
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
            Personalised digital and printed coloring books crafted from your favourite photos for
            kids and adults.
          </p>
          <a
            href="mailto:craftyaura.com@gmail.com"
            className="inline-block text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-accent-coral"
          >
            craftyaura.com@gmail.com
          </a>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
            Explore
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {EXPLORE_LINKS.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
            Policies
          </h2>
          <ul className="mt-3 space-y-2 text-sm">
            {POLICY_LINKS.map((item) => (
              <li key={item.slug}>
                <Link
                  to="/policies/$slug"
                  params={{ slug: item.slug }}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-border/80">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 text-xs text-muted-foreground sm:px-6">
          <p>© {new Date().getFullYear()} Crafty Aura. For personal use only.</p>
          <div className="flex items-center gap-2">
            <BrandFlower tone="coral" className="h-4 w-4" />
            <span>Dispatches from the United States</span>
            <BrandFlower tone="sky" className="h-4 w-4" />
          </div>
        </div>
      </div>
    </footer>
  );
}