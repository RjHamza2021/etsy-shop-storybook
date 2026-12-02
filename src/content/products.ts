import { BASE_PRICE_BY_PAGES_USD, SINGLE_COLORING_PAGE_PRICE_USD } from "./rules";

export interface ProductOccasion {
  slug: string;
  name: string;
  shortDescription: string;
  audience: string;
  isSinglePage?: boolean;
  /** PLACEHOLDER: starting price in USD until WooCommerce sync is wired. */
  startingPriceUsd: number;
  isPlaceholderPrice: true;
}

export const PRODUCTS: readonly ProductOccasion[] = [
  {
    slug: "birthday",
    name: "Birthday",
    shortDescription:
      "Celebrate a favourite milestone with personalised coloring pages made from birthday and family photos.",
    audience: "Kids & Adults",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "first-birthday",
    name: "First Birthday",
    shortDescription:
      "Turn baby's first year of smiles and milestones into a keepsake coloring book for guests and family.",
    audience: "Kids & Family",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "christmas",
    name: "Christmas",
    shortDescription:
      "A cosy holiday gift turning festive family photos into custom coloring pages for winter afternoons.",
    audience: "Kids & Adults",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "wedding-and-couples",
    name: "Wedding and Couples",
    shortDescription:
      "Capture engagement portraits, wedding moments, or anniversary memories in a thoughtful couples keepsake.",
    audience: "Adults & Couples",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "retirement",
    name: "Retirement",
    shortDescription:
      "Celebrate years of memories, travels, and favourite hobbies with a light-hearted personalised coloring book.",
    audience: "Adults",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "pet-portrait",
    name: "Pet Portrait",
    shortDescription:
      "Turn your dog, cat, or beloved pet photos into crisp, fun-to-color line art pages.",
    audience: "Kids & Adults",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "family-keepsake",
    name: "Family Keepsake",
    shortDescription:
      "Bring holidays, everyday moments, and multi-generation portraits together in one custom book.",
    audience: "Kids & Adults",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "best-friends-and-squads",
    name: "Best Friends and Squads",
    shortDescription:
      "Turn group trips, celebrations, and favourite friendship snapshots into a one-of-a-kind gift.",
    audience: "Teens & Adults",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "story-coloring-book-for-kids",
    name: "Story Coloring Book for Kids",
    shortDescription:
      "Make your child the star of their own coloring adventure using your photos and custom page notes.",
    audience: "Kids",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "single-coloring-page",
    name: "Single Coloring Page",
    shortDescription:
      "Just need one custom illustration? Turn a single photo into a ready-to-print US Letter coloring page.",
    audience: "Kids & Adults",
    isSinglePage: true,
    startingPriceUsd: SINGLE_COLORING_PAGE_PRICE_USD, // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    slug: "photo-to-coloring-book",
    name: "Photo-to-Coloring-Book",
    shortDescription:
      "Our classic all-occasion custom coloring book — upload up to 10 photos for kids or adults.",
    audience: "Kids & Adults",
    startingPriceUsd: BASE_PRICE_BY_PAGES_USD[12], // PLACEHOLDER
    isPlaceholderPrice: true,
  },
] as const;