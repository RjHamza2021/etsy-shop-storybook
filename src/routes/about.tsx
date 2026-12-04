import { Link, createFileRoute } from "@tanstack/react-router";
import { Gift, Heart, ShieldCheck, Sparkles, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Crafty Aura" },
      {
        name: "description",
        content:
          "Crafty Aura turns your favourite photos and memories into personalised coloring books. Meet the shop behind the pages.",
      },
      { property: "og:title", content: "About — Crafty Aura" },
      {
        property: "og:description",
        content:
          "Crafty Aura turns your favourite photos and memories into personalised coloring books. Meet the shop behind the pages.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const OFFERINGS = [
  {
    title: "Family keepsake books",
    body: "Everyday moments and group shots, turned into pages the whole family can color together.",
  },
  {
    title: "Pet portrait books",
    body: "Your furry friend's best poses and playful stances, drawn as clean line art.",
  },
  {
    title: "Birthday and milestone books",
    body: "From first birthdays to retirements, a book that celebrates the person of the day.",
  },
  {
    title: "Weddings, couples and friends",
    body: "Engagements, anniversaries and group trips, kept as a book you can color in and share.",
  },
  {
    title: "Kids' story coloring books",
    body: "A story that stars your child, with their photos as the heroes of every page.",
  },
  {
    title: "Your own idea",
    body: "Don't see your occasion? Describe it yourself and we'll build the pages around it.",
  },
] as const;

const REASONS = [
  {
    icon: Heart,
    title: "Made from your own photos",
    body: "Every book is created for you. No two are the same, because no two sets of memories are.",
  },
  {
    icon: Users,
    title: "A real person checks your pages",
    body: "Our team reviews every book, and you see a design proof within 1–3 business days.",
  },
  {
    icon: Sparkles,
    title: "You approve before we finish",
    body: "Nothing is finalised until you've seen your proof and said yes.",
  },
  {
    icon: Gift,
    title: "Digital or printed",
    body: "Get a print-ready PDF, or a printed US Letter book with a stapled or spiral binding.",
  },
] as const;

const ctaClass =
  "inline-flex items-center justify-center rounded-full border-2 border-foreground bg-primary px-6 py-3 font-display text-base font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-4xl px-4 pb-10 pt-16 text-center sm:px-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          About Crafty Aura
        </p>
        <h1 className="mt-2 font-display text-4xl font-bold text-foreground sm:text-5xl">
          Where memories become masterpieces
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          At CraftyAura, we believe every cherished moment deserves to be celebrated. We turn your
          favourite photos into personalised coloring books you can hold, color in and give as a
          gift.
        </p>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Our passion and mission</h2>
        <div className="mt-3 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>
            Our mission is simple, and it means a lot to us: to bring joy, excitement and nostalgia
            into your life with something made just for you. We know how strongly people feel about
            their pets, their families and their favourite memories, and we take pride in honouring
            them.
          </p>
          <p>
            A Crafty Aura book is more than a coloring book. It's a keepsake that holds the essence
            of the people and moments you love, whether it sits on your shelf, comes out on a rainy
            afternoon or is wrapped up as a heartfelt gift.
          </p>
          <p>
            Crafty Aura began on Etsy, creating custom keepsakes for customers who wanted something
            truly personal. Our coloring books grow from the same idea: your story, made into
            something you can hold.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-foreground">What we make</h2>
        <p className="mt-2 text-base text-muted-foreground">
          A wide range of personalised books, so every customer finds something that speaks to
          them.
        </p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {OFFERINGS.map((item) => (
            <li key={item.title} className="rounded-2xl border border-border bg-card p-5">
              <h3 className="font-display text-lg font-semibold text-foreground">{item.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Why choose Crafty Aura</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2">
          {REASONS.map(({ icon: Icon, title, body }) => (
            <li
              key={title}
              className="flex gap-4 rounded-2xl border border-border bg-surface-cream p-5"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-foreground bg-card">
                <Icon className="h-5 w-5 text-foreground" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-display text-base font-bold text-foreground">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-2xl border border-border bg-card p-6">
          <h2 className="inline-flex items-center gap-2 font-display text-2xl font-bold text-foreground">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" /> Our commitment
          </h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-muted-foreground">
            <p>
              We care about quality and creativity. Every page is checked, every proof needs your
              approval, and we keep adding new occasions and ideas to the shop.
            </p>
            <p>
              Your photos are personal, and often they show children. We only use them to make your
              book. We ask that you upload photos you own or have permission to use, and, for
              photos of a child, that you are their parent or legal guardian. Books are for
              personal use, and we can't include licensed characters such as Disney or Marvel.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-4 pb-20 pt-10 text-center sm:px-6">
        <h2 className="font-display text-3xl font-bold text-foreground">
          Let&apos;s create something awesome together
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-base text-muted-foreground">
          Pick an occasion, add your photos and we&apos;ll turn your favourite moments into pages
          to color.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/occasions" className={ctaClass}>
            Browse occasions
          </Link>
          <Link
            to="/contact"
            className="inline-flex items-center justify-center rounded-full border-2 border-foreground bg-card px-6 py-3 font-display text-base font-semibold text-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Ask us a question
          </Link>
        </div>
      </section>
    </div>
  );
}
