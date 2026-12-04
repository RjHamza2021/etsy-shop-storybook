import { createFileRoute } from "@tanstack/react-router";
import { Clock, Mail } from "lucide-react";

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

/**
 * WORDPRESS (headless) SETTINGS
 * When this React app is imported through the WordPress headless plugin on
 * https://books.livetester.website/, the WPForms shortcode below is what WordPress
 * renders inside the form slot. Until then the page shows a demo placeholder.
 */
const WP_SITE_URL = "https://books.livetester.website/";
const WPFORMS_SHORTCODE = '[wpforms id="16" title="false"]';
const CONTACT_EMAIL = "craftyaura.com@gmail.com";

function ContactPage() {
  return (
    <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <h1 className="font-display text-4xl font-bold text-foreground">Contact</h1>
      <p className="mt-3 max-w-2xl text-base text-muted-foreground">
        Questions about your custom coloring book, an order in progress, or which occasion fits
        best? Send us a message and we'll get back to you.
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-[1fr_280px]">
        {/* WPForms slot: the headless plugin replaces the content of this element. */}
        <div
          id="wpforms-contact-slot"
          data-wpforms-shortcode={WPFORMS_SHORTCODE}
          data-wp-site={WP_SITE_URL}
          className="rounded-2xl border border-border bg-card p-6"
        >
          <div className="rounded-xl border border-dashed border-border bg-surface-cream p-6 text-center">
            <Mail className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden="true" />
            <p className="mt-3 font-display text-lg font-semibold text-foreground">
              Contact form coming soon
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Our contact form loads here once the site is connected to WordPress. Until then,
              please email us directly.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 inline-flex rounded-full border-2 border-foreground bg-primary px-6 py-3 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Email {CONTACT_EMAIL}
            </a>
          </div>
        </div>

        <aside className="h-fit space-y-4 rounded-2xl border border-border bg-surface-cream p-5 text-sm">
          <div className="flex items-start gap-3">
            <Mail className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold text-foreground">Email</p>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-foreground underline">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <div>
              <p className="font-semibold text-foreground">Reply time</p>
              <p className="text-muted-foreground">We aim to reply within 1–2 business days.</p>
            </div>
          </div>
          <p className="border-t border-border pt-4 text-xs text-muted-foreground">
            Please don't send photos by email. Upload them securely in the book builder instead.
          </p>
        </aside>
      </div>
    </section>
  );
}
