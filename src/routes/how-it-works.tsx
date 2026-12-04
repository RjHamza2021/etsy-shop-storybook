import { Link, createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS } from "@/content/faqs";
import { BOOK_SPECS, PHOTO_UPLOAD_RULES, TIMING_RULES } from "@/content/rules";

export const Route = createFileRoute("/how-it-works")({
  head: () => ({
    meta: [
      { title: "How It Works & FAQ — Crafty Aura" },
      {
        name: "description",
        content:
          "See how Crafty Aura turns your photos into a personalised coloring book, from upload to proof to delivery, and read answers to common questions.",
      },
      { property: "og:title", content: "How It Works & FAQ — Crafty Aura" },
      {
        property: "og:description",
        content:
          "See how Crafty Aura turns your photos into a personalised coloring book, from upload to proof to delivery, and read answers to common questions.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: HowItWorksPage,
});

const STEPS = [
  {
    title: "Choose your occasion and format",
    body: "Pick the occasion that fits, such as a birthday, a pet portrait or a family keepsake. Then choose Digital PDF, a stapled Saddle Stitch book or a Coil / Spiral book, and 12, 24, 36 or 48 pages.",
  },
  {
    title: "Upload your photos",
    body: `Add up to ${PHOTO_UPLOAD_RULES.maxPhotos} photos (${PHOTO_UPLOAD_RULES.acceptedLabel}, up to ${PHOTO_UPLOAD_RULES.maxFileSizeMb} MB each). Clear, well-lit close-ups work best.`,
  },
  {
    title: "Add your details",
    body: "Write a title for the cover and add notes for your pages, such as names, favourite scenes or things to include. For your own idea, describe the occasion in your own words.",
  },
  {
    title: "Preview your book",
    body: "Flip through the cover and pages, change the title, choose your cover photos and regenerate any page you'd like to see differently.",
  },
  {
    title: "Check out",
    body: "Review your order, tick the final checks and place your order. Custom orders can't be cancelled once work begins, so take a last look first.",
  },
  {
    title: "Approve your proof",
    body: `Our team checks your pages and your design proof is ready within ${TIMING_RULES.proofWindow}. Nothing is finalised until you approve it.`,
  },
  {
    title: "Receive your book",
    body: `Digital orders get a final PDF by email after approval. Printed books arrive about ${TIMING_RULES.printedDeliveryWindow}.`,
  },
] as const;

const PHOTO_TIPS = [
  "Use close-up photos where faces and details are in focus",
  "Choose good light, not too dark and not blurry",
  "Pick different poses and moments for more variety across the pages",
  "Photos should be ones you own or have permission to use",
  "If a child is in the photo, you should be their parent or legal guardian",
] as const;

const ctaClass =
  "inline-flex items-center justify-center rounded-full border-2 border-foreground bg-primary px-6 py-3 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function HowItWorksPage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-4 pb-10 pt-16 text-center sm:px-6">
        <h1 className="font-display text-4xl font-bold text-foreground sm:text-5xl">
          How it works
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          From your photos to a finished coloring book in a few simple steps. You stay in control
          the whole way, because you approve your proof before anything is finalised.
        </p>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <ol className="space-y-4">
          {STEPS.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-2xl border border-border bg-card p-5"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-primary font-display text-base font-bold text-primary-foreground"
              >
                {index + 1}
              </span>
              <div>
                <h2 className="font-display text-lg font-bold text-foreground">{step.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-border bg-surface-cream p-5">
            <h2 className="font-display text-lg font-bold text-foreground">
              Photo tips for the best pages
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              {PHOTO_TIPS.map((tip) => (
                <li key={tip} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-border bg-surface-cream p-5">
            <h2 className="font-display text-lg font-bold text-foreground">What you receive</h2>
            <ul className="mt-3 space-y-2 text-sm text-foreground">
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {BOOK_SPECS.sizeLabel} pages at {BOOK_SPECS.resolutionLabel}
                </span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>A cover with your title and photos, plus a back cover</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>12, 24, 36 or 48 pages of line art made from your photos</span>
              </li>
              <li className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Digital PDF, or a printed book that ships from the United States</span>
              </li>
            </ul>
            <p className="mt-3 text-xs text-muted-foreground">
              Line drawings are simplified, so they may not capture every facial detail. Books are
              for personal use only.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-3xl font-bold text-foreground">
          Frequently asked questions
        </h2>
        <Accordion type="single" collapsible className="mt-4">
          {FAQS.map((faq) => (
            <AccordionItem key={faq.id} value={faq.id}>
              <AccordionTrigger className="text-left font-display text-base font-semibold text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
        <p className="mt-4 text-sm text-muted-foreground">
          Still have a question?{" "}
          <Link to="/contact" className="font-semibold text-foreground underline">
            Contact us
          </Link>
          .
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 pt-6 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold text-foreground">Ready to start?</h2>
        <p className="mx-auto mt-2 max-w-xl text-base text-muted-foreground">
          Choose an occasion and turn your favourite photos into a book you can color in.
        </p>
        <div className="mt-6">
          <Link to="/occasions" className={ctaClass}>
            Browse occasions
          </Link>
        </div>
      </section>
    </div>
  );
}
