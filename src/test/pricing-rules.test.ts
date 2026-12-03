import { describe, expect, it } from "vitest";

import { POLICIES } from "@/content/policies";
import { PRODUCTS } from "@/content/products";
import { REVIEWS } from "@/content/reviews";
import {
  COVER_TEXT_MAX_LENGTH,
  PHOTO_UPLOAD_RULES,
  SINGLE_COLORING_PAGE_PRICE_USD,
  calculateBookTotalUsd,
  calculateBookUnitPriceUsd,
} from "@/content/rules";
import { getFaqs, getProducts, submitOrder } from "@/lib/api";

describe("Crafty Aura product and pricing rules", () => {
  it("calculates Digital File base prices by page count", () => {
    expect(calculateBookUnitPriceUsd("digital", 12)).toBe(9.98);
    expect(calculateBookUnitPriceUsd("digital", 24)).toBe(19.98);
    expect(calculateBookUnitPriceUsd("digital", 36)).toBe(29.98);
    expect(calculateBookUnitPriceUsd("digital", 48)).toBe(39.98);
  });

  it("adds Saddle Stitch (+30) and Coil/Spiral (+40) format add-ons", () => {
    expect(calculateBookUnitPriceUsd("coil-spiral", 12)).toBe(49.98);
    expect(calculateBookUnitPriceUsd("saddle-stitch", 48)).toBe(69.98);
    expect(calculateBookTotalUsd("saddle-stitch", 24, 2)).toBe(99.96);
  });

  it("defines single coloring page price and upload/cover limits", () => {
    expect(SINGLE_COLORING_PAGE_PRICE_USD).toBe(4.99);
    expect(PHOTO_UPLOAD_RULES.maxPhotos).toBe(10);
    expect(PHOTO_UPLOAD_RULES.maxFileSizeMb).toBe(15);
    expect(COVER_TEXT_MAX_LENGTH).toBe(256);
  });

  it("lists the three Etsy shop reviews and marks all policies as draft", () => {
    expect(REVIEWS).toHaveLength(3);
    for (const review of REVIEWS) {
      expect(review.rating).toBe(5);
      expect(review.quote.length).toBeGreaterThan(0);
    }
    expect(PRODUCTS).toHaveLength(11);
    expect(POLICIES).toHaveLength(4);
    for (const policy of POLICIES) {
      expect(policy.statusLabel).toBe("Draft, pending legal review");
    }
  });

  it("exposes local api helpers and submitOrder stub", async () => {
    const products = await getProducts();
    const faqs = await getFaqs();
    const order = await submitOrder({ items: [], consentConfirmed: true });

    expect(products).toHaveLength(11);
    expect(faqs.length).toBeGreaterThan(0);
    expect(order.status).toBe("coming_soon");
  });
});