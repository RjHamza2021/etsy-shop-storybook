import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, BadgeCheck, Printer, ShieldCheck, Truck } from "lucide-react";

import sampleAfter from "@/assets/sample-after.png";
import sampleBefore from "@/assets/sample-before.png";
import { BrandFlower } from "@/components/BrandFlower";
import { CustomOccasionTile } from "@/components/CustomOccasionTile";
import { HomePricingSection } from "@/components/HomePricingSection";
import { BeforeAfterSlider } from "@/components/home/BeforeAfterSlider";
import { ContinueWhereYouLeftOff } from "@/components/home/ContinueWhereYouLeftOff";
import { ReviewsSection } from "@/components/ReviewsSection";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/content/faqs";
import { PRODUCTS } from "@/content/products";
import { BASE_PRICE_BY_PAGES_USD, BOOK_SPECS, TIMING_RULES, formatUsd } from "@/content/rules";

const HOW_IT_WORKS_STEPS = [
  {
    number: "1",
    title: "Upload photos",
    description:
      "Share up to 10 clear, well-lit photos along with your cover title, message, and any page notes.",
  },
  {
    number: "2",
    title: "AI creates it, we check it, you approve it",
    description:
      "Our AI tools turn your photos into coloring pages and our team checks each one. You get a design proof within 1–3 business days. Nothing is finalised until you approve it.",
  },
  {
    number: "3",
    title: "We print and ship or send your digital copy",
    description:
      "Receive your final 300 DPI PDF after approval, or have your printed book arrive in about 6–10 business days.",
  },
] as const;

const TRUST_ITEMS = [
  {
    icon: ShieldCheck,
    title: "Proof before print",
    text: "You approve your design before anything is finalised.",
  },
  {
    icon: BadgeCheck,
    title: "Team-checked pages",
    text: "A person reviews every page after the AI creates it.",
  },
  {
    icon: Printer,
    title: "Print-ready quality",
    text: `${BOOK_SPECS.sizeLabel} at ${BOOK_SPECS.resolutionLabel}.`,
  },
  {
    icon: Truck,
    title: "Printed and shipped",
    text: `Dispatched from the ${TIMING_RULES.dispatchOrigin}.`,
  },
] as const;

const IDEAS = [
  {
    title: "For screen-free fun",
    text: "Turn family photos into pages that keep little hands busy on rainy days, car trips and quiet afternoons.",
  },
  {
    title: "For special occasions",
    text: "Birthdays, weddings, holidays and retirements become a keepsake that guests can colour in together.",
  },
  {
    title: "For staying connected",
    text: "Send grandparents, cousins and friends a personal gift that brings everyone into the same memories.",
  },
] as const;

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Crafty Aura — Turn Your Photos Into a Personalised Coloring Book" },
      {
        name: "description",
        content:
          "Personalised digital PDF and printed coloring books made from your favourite photos for kids and adults.",
      },
      { property: "og:title", content: "Crafty Aura — Personalised Coloring Books" },
      {
        property: "og:description",
        content: "Turn your favourite photos into a custom digital or printed coloring book.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* Hero + Before/After Pair */}
      <section className="bg-surface-cream py-14 sm:py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-semibold text-foreground sm:text-sm">
              <BrandFlower tone="coral" className="h-4 w-4" />
              <span>Personalised Coloring Books for Kids &amp; Adults</span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-6xl">
              Turn your photos into a coloring book
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              A thoughtful digital PDF or printed keepsake gift made from your favourite memories.
              Review and approve your design proof in {TIMING_RULES.proofWindow} before anything is
              finalised.
            </p>
            <p className="mt-6 font-display text-sm font-semibold text-foreground">
              From {formatUsd(BASE_PRICE_BY_PAGES_USD[12])} · Digital PDF or printed book
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <Link
                to="/create"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-primary px-7 py-3.5 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span>Start Your Book</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href="#how-it-works"
                className="inline-flex items-center rounded-full border-2 border-border bg-card px-6 py-3.5 font-display text-base font-semibold text-foreground hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                How it works
              </a>
            </div>
            <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-muted-foreground sm:text-sm">
              <li>
                {BOOK_SPECS.sizeLabel} · {BOOK_SPECS.resolutionLabel}
              </li>
              <li>Proof in {TIMING_RULES.proofWindow}</li>
              <li>Dispatches from the {TIMING_RULES.dispatchOrigin}</li>
            </ul>
          </div>

          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <figure className="overflow-hidden rounded-2xl border-2 border-foreground bg-card">
                <img
                  src={sampleBefore}
                  alt="Sample original birthday photo of a smiling child with a golden retriever puppy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="border-t border-border bg-card px-3 py-2 text-center font-display text-xs font-semibold text-foreground sm:text-sm">
                  Your photo
                </figcaption>
              </figure>
              <figure className="overflow-hidden rounded-2xl border-2 border-foreground bg-card">
                <img
                  src={sampleAfter}
                  alt="Matching black-and-white coloring book line-art illustration of the child and puppy"
                  className="aspect-[4/5] w-full object-cover"
                />
                <figcaption className="border-t border-border bg-primary/35 px-3 py-2 text-center font-display text-xs font-semibold text-foreground sm:text-sm">
                  Coloring page
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Saved drafts (shown only if this browser has any) */}
      <ContinueWhereYouLeftOff />

      {/* See the magic: slider + 3 steps */}
      <section
        id="how-it-works"
        aria-labelledby="how-it-works-heading"
        className="bg-background py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <h2
              id="how-it-works-heading"
              className="font-display text-3xl font-bold text-foreground sm:text-4xl"
            >
              See the magic happen
            </h2>
            <p className="mt-3 text-base text-muted-foreground">
              Drag the slider to see how a photo becomes a coloring page.
            </p>
          </div>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-2">
            <BeforeAfterSlider />
            <div>
              <ol className="space-y-7">
                {HOW_IT_WORKS_STEPS.map((step) => (
                  <li key={step.number} className="flex gap-4">
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-primary font-display text-lg font-bold text-primary-foreground">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-foreground">
                        {step.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                        {step.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/create"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-primary px-6 py-3 font-display text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <span>Try with your photos</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/how-it-works"
                  className="font-display text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-accent-coral"
                >
                  Full process &amp; photo tips
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Occasion Tiles */}
      <section aria-labelledby="occasions-heading" className="bg-surface-cream py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <h2
                id="occasions-heading"
                className="font-display text-3xl font-bold text-foreground sm:text-4xl"
              >
                Made for every occasion
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                We create personalised coloring books for both kids and adults.
              </p>
            </div>
            <Link
              to="/occasions"
              className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-foreground underline decoration-primary decoration-2 underline-offset-4 hover:text-accent-coral"
            >
              <span>View all occasions</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS.map((item) => (
              <Link
                key={item.slug}
                to="/occasions/$slug"
                params={{ slug: item.slug }}
                className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-5 transition-colors hover:border-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <div>
                  <p className="text-xs font-semibold text-muted-foreground">{item.audience}</p>
                  <h3 className="mt-1 font-display text-lg font-semibold text-foreground group-hover:text-accent-coral">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {item.shortDescription}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-foreground">
                  <span>Explore theme</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
            <CustomOccasionTile />
          </div>
        </div>
      </section>

      {/* Formats and pricing */}
      <HomePricingSection />

      {/* Trust row */}
      <section aria-label="Why Crafty Aura" className="bg-surface-cream py-14">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {TRUST_ITEMS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="text-center">
              <span className="mx-auto inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-foreground bg-card">
                <Icon className="h-5 w-5 text-foreground" aria-hidden="true" />
              </span>
              <h3 className="mt-3 font-display text-base font-semibold text-foreground">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section aria-labelledby="faq-heading" className="bg-surface-cream py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2
            id="faq-heading"
            className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <Accordion
            type="single"
            collapsible
            className="mt-10 rounded-2xl border border-border bg-card px-6"
          >
            {FAQS.map((faq) => (
              <AccordionItem key={faq.id} value={faq.id}>
                <AccordionTrigger className="text-left font-display text-base font-semibold text-foreground hover:no-underline">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Hidden until src/content/reviews.ts has entries */}
      <ReviewsSection />

      {/* Ideas for every age */}
      <section aria-labelledby="ideas-heading" className="bg-background py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2
            id="ideas-heading"
            className="text-center font-display text-3xl font-bold text-foreground sm:text-4xl"
          >
            Personalised coloring books for kids &amp; families
          </h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {IDEAS.map((idea) => (
              <div key={idea.title} className="rounded-2xl border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-foreground">{idea.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{idea.text}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted-foreground">
            Note: we don&apos;t make licensed characters (Disney, Marvel, etc.). Crafty Aura books
            are made from your own photos for personal use.
          </p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="rounded-3xl border-2 border-foreground bg-surface-cream px-6 py-12 text-center sm:px-12">
            <div className="mb-4 flex items-center justify-center gap-3">
              <BrandFlower tone="coral" className="h-6 w-6" />
              <BrandFlower tone="sky" className="h-6 w-6" />
            </div>
            <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
              Ready to turn your photos into coloring pages?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-muted-foreground">
              Pick your theme, choose digital or printed binding, and upload up to 10 favourite
              photos. You approve your proof before anything is finalised.
            </p>
            <div className="mt-7">
              <Link
                to="/create"
                className="inline-flex items-center gap-2 rounded-full border-2 border-foreground bg-primary px-8 py-3.5 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <span>Start Your Book</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
