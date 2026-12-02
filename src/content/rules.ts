export type FormatId = "digital" | "saddle-stitch" | "coil-spiral";
export type PageCount = 12 | 24 | 36 | 48;

export interface FormatOption {
  id: FormatId;
  label: string;
  shortLabel: string;
  description: string;
  /** PLACEHOLDER: real add-on prices will come from WooCommerce. */
  addOnUsd: number;
  isPlaceholderPrice: true;
}

export const FORMAT_OPTIONS: readonly FormatOption[] = [
  {
    id: "digital",
    label: "Digital File",
    shortLabel: "Digital PDF",
    description: "Print-ready high-resolution PDF sent after you approve your proof.",
    addOnUsd: 0, // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    id: "saddle-stitch",
    label: "Saddle Stitch (Stapled)",
    shortLabel: "Saddle Stitch",
    description: "Printed US Letter coloring book with a clean stapled spine.",
    addOnUsd: 30.0, // PLACEHOLDER
    isPlaceholderPrice: true,
  },
  {
    id: "coil-spiral",
    label: "Coil / Spiral Bound",
    shortLabel: "Coil / Spiral",
    description: "Printed US Letter coloring book with spiral binding that lays flat.",
    addOnUsd: 40.0, // PLACEHOLDER
    isPlaceholderPrice: true,
  },
] as const;

export const PAGE_COUNTS: readonly PageCount[] = [12, 24, 36, 48] as const;

/** PLACEHOLDER: base prices (Digital File) by page count in USD. Real prices will come from WooCommerce. */
export const BASE_PRICE_BY_PAGES_USD: Readonly<Record<PageCount, number>> = {
  12: 9.98, // PLACEHOLDER
  24: 19.98, // PLACEHOLDER
  36: 29.98, // PLACEHOLDER
  48: 39.98, // PLACEHOLDER
};

/** PLACEHOLDER: single coloring page price in USD. Real price will come from WooCommerce. */
export const SINGLE_COLORING_PAGE_PRICE_USD = 4.99; // PLACEHOLDER

/**
 * Single configuration constant for allowed page counts per format.
 * Update here if print-on-demand (Lulu) binding constraints change.
 */
export const FORMAT_PAGE_RESTRICTIONS: Readonly<Record<FormatId, readonly PageCount[]>> = {
  digital: [12, 24, 36, 48],
  "saddle-stitch": [12, 24, 36, 48],
  "coil-spiral": [12, 24, 36, 48],
};

export const BOOK_SPECS = {
  sizeLabel: "US Letter (8.5 × 11 in)",
  resolutionLabel: "300 DPI",
} as const;

export const PHOTO_UPLOAD_RULES = {
  maxPhotos: 10,
  maxFileSizeMb: 15,
  maxFileSizeBytes: 15 * 1024 * 1024,
  acceptedMimeTypes: ["image/jpeg", "image/png", "image/webp"] as const,
  acceptedLabel: "JPG, PNG, or WebP",
} as const;

export const COVER_TEXT_MAX_LENGTH = 256;

export const TIMING_RULES = {
  proofWindow: "1–3 business days",
  printedDeliveryWindow: "6–10 business days after approval",
  dispatchOrigin: "United States",
  deliveryNotice: "Delivery options are confirmed at checkout",
} as const;

export function getAllowedPagesForFormat(formatId: FormatId): readonly PageCount[] {
  return FORMAT_PAGE_RESTRICTIONS[formatId];
}

export function calculateBookUnitPriceUsd(formatId: FormatId, pages: PageCount): number {
  const format = FORMAT_OPTIONS.find((item) => item.id === formatId);
  const base = BASE_PRICE_BY_PAGES_USD[pages];
  const addOn = format ? format.addOnUsd : 0;
  return Number((base + addOn).toFixed(2));
}

export function calculateBookTotalUsd(
  formatId: FormatId,
  pages: PageCount,
  quantity: number,
): number {
  const safeQty = Math.max(1, Math.floor(quantity));
  return Number((calculateBookUnitPriceUsd(formatId, pages) * safeQty).toFixed(2));
}

export function calculateSinglePageTotalUsd(quantity: number): number {
  const safeQty = Math.max(1, Math.floor(quantity));
  return Number((SINGLE_COLORING_PAGE_PRICE_USD * safeQty).toFixed(2));
}

export function formatUsd(amount: number): string {
  return `$${amount.toFixed(2)} USD`;
}