export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: readonly FaqItem[] = [
  {
    id: "how-it-works",
    question: "How does the proof and approval process work?",
    answer:
      "You send your photos and page instructions, and we turn them into coloring pages. Your design proof is ready within 1–3 business days, and you approve the proof before anything is finalised.",
  },
  {
    id: "delivery-times",
    question: "How long does digital or printed delivery take?",
    answer:
      "For Digital File orders, you receive your final 300 DPI US Letter PDF after you approve the proof. For printed books (Saddle Stitch or Coil/Spiral Bound), delivery takes about 6–10 business days after approval.",
  },
  {
    id: "photo-guidelines",
    question: "What kind of photos work best?",
    answer:
      "Close-up, clear photos in good light with faces and details in focus work best. You can upload up to 10 photos (JPG, PNG, or WebP, up to 15 MB each). If a photo is too dark or blurry, we'll tell you before creating your pages.",
  },
  {
    id: "book-specs",
    question: "What size and quality are the pages?",
    answer:
      "All pages are formatted to US Letter (8.5 × 11 in) at 300 DPI. Choose between 12, 24, 36, or 48 pages in Digital File, Saddle Stitch (stapled), or Coil/Spiral Bound formats.",
  },
  {
    id: "shipping-origin",
    question: "Where do printed books ship from?",
    answer:
      "Printed orders dispatch from the United States. Delivery availability varies by country — delivery options are confirmed at checkout. Non-US buyers may owe import duties or taxes on delivery.",
  },
  {
    id: "cancellations",
    question: "Can I cancel or return a custom coloring book?",
    answer:
      "Because every book is made to order from your photos, custom orders can't be cancelled, returned, or exchanged once work begins. If something is wrong with your order, please contact us at craftyaura.com@gmail.com.",
  },
  {
    id: "content-rules",
    question: "Are there any restrictions on photos or characters?",
    answer:
      "Line drawings are simplified by nature and may not capture every facial detail. Books are for personal use only, and we cannot include licensed characters (such as Disney, Marvel, or similar brands).",
  },
] as const;