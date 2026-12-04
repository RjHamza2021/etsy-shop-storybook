/**
 * Preview-step promotion (DEMO).
 * PLACEHOLDER coupon: when we go live this code is created as a WooCommerce coupon
 * (WooCommerce > Marketing > Coupons, percentage discount) and validated through the REST API.
 * See validateCoupon() in src/lib/api.ts.
 */
export const PROMO_COUPON = {
  code: "CRAFTY20",
  percentOff: 20,
  /** Filled in when the matching WooCommerce coupon exists. */
  wooCouponId: null as number | null,
} as const;

/** Occasion-specific tip shown in the "How's the book looking?" banner. */
const OCCASION_TIPS: Readonly<Record<string, string>> = {
  birthday: "Add party moments, cake and gift photos",
  "first-birthday": "Add milestone moments, smiles and smash-cake photos",
  christmas: "Add tree, family and festive photos",
  "wedding-and-couples": "Add engagement, ceremony and anniversary photos",
  retirement: "Add favourite memories, hobbies and travel photos",
  "pet-portrait": "Add different poses and close-ups of your pet",
  "family-keepsake": "Add everyday moments and group shots",
  "best-friends-and-squads": "Add group trips, nights out and silly selfies",
  "story-coloring-book-for-kids": "Add clear photos of the child to star in the story",
  "single-coloring-page": "Pick your clearest, best-lit photo",
  "photo-to-coloring-book": "Add all your favourite photos",
};

export function getBannerCopy(
  occasionSlug: string,
  occasionName: string,
  maxPhotos: number,
  pageCount: number,
): { tip: string; body: string } {
  const tip = OCCASION_TIPS[occasionSlug] ?? "Add more of your favourite photos";
  const pages = `${pageCount} ${pageCount === 1 ? "page" : "pages"}`;
  const body =
    pageCount === 1
      ? `${tip} for the best result.`
      : `The more photos, the better your ${occasionName.toLowerCase()} book! ${tip}. You can add up to ${maxPhotos} photos for more variety across your ${pages}.`;
  return { tip, body };
}
