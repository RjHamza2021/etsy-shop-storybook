import { describe, expect, it } from "vitest";

import { COVER_TEXT_MAX_LENGTH, PHOTO_UPLOAD_RULES } from "@/content/rules";
import {
  getTotalPriceForSelection,
  getUnitPriceForSelection,
  validatePhotoFiles,
  validateStepDetails,
} from "@/lib/builder-validation";

describe("Create Your Book builder validation", () => {
  it("accepts JPG, PNG, and WebP photos under 15 MB up to 10 photos", () => {
    const files = [
      { name: "a.jpg", type: "image/jpeg", size: 2 * 1024 * 1024 },
      { name: "b.png", type: "image/png", size: 4 * 1024 * 1024 },
      { name: "c.webp", type: "image/webp", size: 1 * 1024 * 1024 },
    ];
    const result = validatePhotoFiles(files, 0);
    expect(result.accepted).toHaveLength(3);
    expect(result.errors).toHaveLength(0);
  });

  it("rejects unsupported file types, files over 15 MB, and photos beyond max limit", () => {
    const files = [
      { name: "doc.pdf", type: "application/pdf", size: 500_000 },
      { name: "huge.jpg", type: "image/jpeg", size: PHOTO_UPLOAD_RULES.maxFileSizeBytes + 1 },
      { name: "ok-1.jpg", type: "image/jpeg", size: 500_000 },
      { name: "ok-2.jpg", type: "image/jpeg", size: 500_000 },
    ];
    const result = validatePhotoFiles(files, 9, 10);
    expect(result.accepted).toHaveLength(1);
    expect(result.accepted[0]?.name).toBe("ok-1.jpg");
    expect(result.errors).toHaveLength(3);
  });

  it("requires photo-rights consent and enforces 256-character cover text limit", () => {
    expect(
      validateStepDetails({ coverTitle: "Birthday", coverMessage: "Hi", consentConfirmed: false }),
    ).toMatch(/permission/i);

    expect(
      validateStepDetails({
        coverTitle: "Birthday",
        coverMessage: "a".repeat(COVER_TEXT_MAX_LENGTH + 1),
        consentConfirmed: true,
      }),
    ).toMatch(/256/);

    expect(
      validateStepDetails({
        coverTitle: "Mia's 5th Birthday",
        coverMessage: "a".repeat(COVER_TEXT_MAX_LENGTH),
        consentConfirmed: true,
      }),
    ).toBeNull();
  });

  it("computes live unit and total prices for books and single coloring page", () => {
    expect(getUnitPriceForSelection(true, "digital", 12)).toBe(4.99);
    expect(getTotalPriceForSelection(true, "digital", 12, 3)).toBe(14.97);
    expect(getUnitPriceForSelection(false, "coil-spiral", 12)).toBe(49.98);
    expect(getTotalPriceForSelection(false, "saddle-stitch", 48, 2)).toBe(139.96);
  });
});