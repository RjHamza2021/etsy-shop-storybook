export type PolicySlug = "shipping" | "returns" | "privacy" | "terms";

export interface PolicySection {
  heading: string;
  body: string;
}

export interface PolicyDocument {
  slug: PolicySlug;
  title: string;
  statusLabel: "Draft, pending legal review";
  summary: string;
  sections: readonly PolicySection[];
}

export const POLICIES: readonly PolicyDocument[] = [
  {
    slug: "shipping",
    title: "Shipping and Delivery",
    statusLabel: "Draft, pending legal review",
    summary: "Proof timelines, digital PDF delivery, and printed book dispatch details.",
    sections: [
      {
        heading: "Design Proof Timeline",
        body: "After you submit your photos and page instructions, we prepare your design proof within 1–3 business days. Nothing is finalised or printed until you approve the proof.",
      },
      {
        heading: "Digital File Delivery",
        body: "Once you approve your proof, we send your final US Letter (8.5 × 11 in, 300 DPI) PDF file.",
      },
      {
        heading: "Printed Book Shipping",
        body: "Printed orders (Saddle Stitch and Coil/Spiral Bound) dispatch from the United States and take about 6–10 business days to arrive after proof approval. Delivery availability varies by country — delivery options are confirmed at checkout.",
      },
      {
        heading: "Customs, Duties & Taxes",
        body: "Non-US buyers may owe import duties, customs fees, or local taxes on delivery. These charges are the buyer's responsibility.",
      },
    ],
  },
  {
    slug: "returns",
    title: "Returns and Cancellations",
    statusLabel: "Draft, pending legal review",
    summary: "How custom-order cancellations, returns, and order issues are handled.",
    sections: [
      {
        heading: "Custom Made-to-Order Policy",
        body: "Because every Crafty Aura coloring book is personalised from your photos, custom orders cannot be cancelled, returned, or exchanged once work begins.",
      },
      {
        heading: "Proof Review Before Finalising",
        body: "You receive a design proof within 1–3 business days and approve it before we finalise your digital PDF or send your printed book to production.",
      },
      {
        heading: "If Something Is Wrong",
        body: "If your order arrives damaged or something is wrong with your files, please contact us at craftyaura.com@gmail.com and we will help make it right.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    statusLabel: "Draft, pending legal review",
    summary: "How we handle your uploaded photos, AI processing, retention, and deletion requests.",
    sections: [
      {
        heading: "Photos Uploaded for Your Book",
        body: "Photos you upload are used solely to create your personalised coloring book pages and fulfil your order. We do not sell your photos or personal data.",
      },
      {
        heading: "Processing With AI Tools",
        body: "To convert photographs into clean coloring-book line art, uploaded photos are processed using AI-assisted illustration tools as part of our design workflow.",
      },
      {
        heading: "Children's Photos",
        body: "Orders may include photos of children. You must have the right to use every photo you upload and permission from the people (or parents/guardians) pictured in them.",
      },
      {
        heading: "Photo Retention & Deletion",
        body: "Uploaded photos are deleted after [X days] once your order is completed. You may also request earlier deletion of your photos at any time by emailing craftyaura.com@gmail.com.",
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    statusLabel: "Draft, pending legal review",
    summary: "Personal use license, photo permissions, and content guidelines.",
    sections: [
      {
        heading: "Personal Use Only",
        body: "All Crafty Aura coloring books and single coloring pages are created for personal use only and may not be resold or redistributed commercially.",
      },
      {
        heading: "Artistic Simplification",
        body: "Line drawings are simplified by nature to make them enjoyable to color and may not capture every facial or background detail from the original photograph.",
      },
      {
        heading: "Photo Rights & Licensed Characters",
        body: "By submitting photos, you confirm you have the right to use them and permission from the people in them. We cannot accept requests featuring licensed characters (such as Disney, Marvel, or other copyrighted franchises).",
      },
    ],
  },
] as const;