export interface CustomerReview {
  id: string;
  author: string;
  quote: string;
  occasion?: string;
}

/**
 * Intentionally empty until verified customer reviews are added.
 * ReviewsSection stays hidden while this list has no entries.
 */
export const REVIEWS: readonly CustomerReview[] = [];