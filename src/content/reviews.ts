export interface CustomerReview {
  id: string;
  author: string;
  quote: string;
  /** 1 to 5 */
  rating: number;
  /** Display date as shown on Etsy */
  date: string;
  occasion?: string;
}

/** Link shown under the reviews so visitors can check the source. */
export const REVIEWS_SOURCE = {
  label: "Crafty Aura on Etsy",
  url: "https://www.etsy.com/shop/CraftyAuraCom",
} as const;

/**
 * Reviews copied from the Crafty Aura Etsy shop.
 * Note: these were left on other Crafty Aura products, not coloring books.
 * ReviewsSection stays hidden while this list has no entries.
 */
export const REVIEWS: readonly CustomerReview[] = [
  {
    id: "patricia-2025-06-28",
    author: "Patricia",
    quote: "Very good depictions. Customer service is very good.",
    rating: 5,
    date: "28 Jun, 2025",
  },
  {
    id: "patricia-2025-06-22",
    author: "Patricia",
    quote: "Very good quality. It matched the description. Exceeded expectations. Thank you!",
    rating: 5,
    date: "22 Jun, 2025",
  },
  {
    id: "sylvie-2025-08-24",
    author: "Sylvie",
    quote: "The result is perfect! Thank you!",
    rating: 5,
    date: "24 Aug, 2025",
  },
];
