export type PolicySlug = "shipping" | "returns" | "privacy" | "terms";

export interface PolicySection {
  heading: string;
  /**
   * Plain text. Separate paragraphs with a blank line ("\n\n").
   * Lines starting with "- " are shown as bullet points.
   */
  body: string;
}

export interface PolicyDocument {
  slug: PolicySlug;
  title: string;
  statusLabel: "Draft, pending legal review";
  lastUpdated: string;
  summary: string;
  sections: readonly PolicySection[];
}

export const POLICIES: readonly PolicyDocument[] = [
  {
    slug: "shipping",
    title: "Shipping and Delivery",
    statusLabel: "Draft, pending legal review",
    lastUpdated: "December 2026",
    summary: "Proof timelines, digital PDF delivery, printed book dispatch, and import taxes.",
    sections: [
      {
        heading: "Design Proof Timeline",
        body: "After you submit your photos and page instructions, we prepare your design proof within 1–3 business days. Nothing is finalised or printed until you approve the proof.",
      },
      {
        heading: "Digital File Delivery",
        body: "Once you approve your proof, we email your final US Letter (8.5 × 11 in, 300 DPI) PDF file to the address on your order.",
      },
      {
        heading: "Printed Book Delivery",
        body: "Printed orders (Saddle Stitch and Coil / Spiral Bound) dispatch from the United States and take about 6–10 business days to arrive after you approve your proof.\n\nEstimated arrival times are shown in the item details, and delivery options are confirmed at checkout. Delivery availability varies by country.",
      },
      {
        heading: "Customs and Import Taxes",
        body: "Printed books ship from the United States, so deliveries within the US do not involve import duties.\n\nBuyers outside the US may need to pay import duties, customs fees or local taxes when their order is delivered. These charges are the buyer's responsibility. You can message us to confirm how these fees will be handled for your order.\n\nWe are not responsible for customs-related delays.",
      },
      {
        heading: "Delivery Address",
        body: "Please check your shipping address carefully at checkout. We are not able to resend an order that was delivered to an incorrect address provided by the buyer.",
      },
      {
        heading: "Problems With Your Delivery",
        body: "If your order is late, lost or arrives damaged, email craftyaura.com@gmail.com with your order reference and we will help. See our Returns and Cancellations policy for how we put things right.",
      },
    ],
  },
  {
    slug: "returns",
    title: "Returns, Exchanges and Cancellations",
    statusLabel: "Draft, pending legal review",
    lastUpdated: "December 2026",
    summary:
      "Why custom orders can't be cancelled or returned, how proofs and revisions work, and how we fix problems.",
    sections: [
      {
        heading: "Cancellations",
        body: "Cancellations are not accepted. Every Crafty Aura book is made to order from your own photos, and work begins on your order straight away.\n\nIf you have any problem with your order, please contact us.",
      },
      {
        heading: "Returns and Exchanges",
        body: "Because each book is personalised, we cannot accept returns or exchanges for a change of mind, or because you would have preferred a different style or photo, once your proof is approved.\n\nThis is why we show you a design proof first. Please review it carefully.",
      },
      {
        heading: "Proof Review and Revisions",
        body: "You receive a design proof within 1–3 business days. Before you approve it, you can ask us to correct mistakes such as a misspelled title or name, the wrong photo on a page, or a page that does not match your instructions.\n\nYour order includes up to 2 rounds of revisions. Once you approve your proof, we finalise your digital PDF or send your printed book to production, and further changes are not possible.",
      },
      {
        heading: "When We Will Make It Right",
        body: "We want you to be happy with your book. Contact us within 7 days of delivery, with your order reference and a clear photo or screenshot where it helps, if:\n- Your printed book arrives damaged\n- Your book has a printing or binding fault, such as missing or misprinted pages\n- Your digital file will not open, or does not match the proof you approved\n- You received the wrong item\n\nDepending on the problem, we will reprint, replace or fix your order, or issue a refund. We will tell you what we can do within 2 business days of hearing from you.",
      },
      {
        heading: "What Is Not Covered",
        body: "We cannot offer a refund or replacement for:\n- Details you approved in your proof\n- Line art that is simplified and does not capture every facial or background detail, which is how line drawings work\n- Photos that were dark, blurry or low quality, where we flagged this to you\n- Delays or fees caused by customs, or an incorrect delivery address provided by the buyer",
      },
      {
        heading: "Your Legal Rights",
        body: "Nothing in this policy limits any rights you have under the consumer laws where you live.",
      },
      {
        heading: "How to Contact Us",
        body: "Email craftyaura.com@gmail.com and include your order reference. We aim to reply within 1–2 business days.",
      },
    ],
  },
  {
    slug: "privacy",
    title: "Privacy Policy",
    statusLabel: "Draft, pending legal review",
    lastUpdated: "December 2026",
    summary:
      "What we collect, how we use your photos and details, who we share them with, and how long we keep them.",
    sections: [
      {
        heading: "Our Commitment",
        body: "At CraftyAura, we value your privacy and are committed to protecting your personal information. This Privacy Policy explains how we collect, use and share your data when you visit our site, place an order or get in touch with us.",
      },
      {
        heading: "1. Information We Collect",
        body: "When you place an order or contact us, we may collect:\n- Your name\n- Your email address\n- Your shipping and billing address (for printed orders)\n- Payment information, which is processed securely by our payment providers. We do not store your full card details.\n- Your order details and any extra information you give us for customisation, such as a cover title or page notes\n- The photos you upload to create your book",
      },
      {
        heading: "2. How We Use Your Information",
        body: "We use your personal information to:\n- Process and fulfil your order, including creating your book from your photos\n- Communicate with you about your order, your questions or support requests\n- Comply with legal and tax obligations\n- Improve our shop, products and customer service",
      },
      {
        heading: "3. Your Photos and AI Processing",
        body: "Photos you upload are used only to create your personalised coloring book pages and fulfil your order. We do not sell your photos or personal data.\n\nTo turn photographs into coloring-book line art, uploaded photos are processed using AI-assisted illustration tools as part of our design workflow.",
      },
      {
        heading: "4. Photos of Children",
        body: "Orders may include photos of children. You must have the right to use every photo you upload, and permission from the people pictured, or from their parents or guardians. If a child appears in a photo, you confirm that you are their parent or legal guardian.\n\nWe do not knowingly collect personal information directly from children.",
      },
      {
        heading: "5. Information Sharing and Disclosure",
        body: "We do not sell your personal information. We share it only where needed to complete your order or as the law requires:\n- Payment providers, to process your payment\n- Service providers that help us create, print and deliver your order, which may include image-processing tools, printing partners and delivery services. They receive only the information they need for that purpose, such as your shipping details for delivery.\n- Authorities or other parties, where required by law",
      },
      {
        heading: "6. Data Retention and Deletion",
        body: "We keep your personal information only as long as necessary to fulfil your order, comply with legal obligations and resolve disputes.\n\nUploaded photos are deleted [X days] after your order is completed. You can ask us to delete your photos or other personal information earlier at any time by emailing craftyaura.com@gmail.com.",
      },
      {
        heading: "7. Changes to This Policy",
        body: "We may update this policy from time to time. Any changes will be posted on this page, so please review it periodically.",
      },
      {
        heading: "8. Contact Us",
        body: "If you have any questions about this Privacy Policy, email us at craftyaura.com@gmail.com.\n\nBy using our site, you agree to the terms outlined in this Privacy Policy. Thank you for shopping with CraftyAura!",
      },
    ],
  },
  {
    slug: "terms",
    title: "Terms of Service",
    statusLabel: "Draft, pending legal review",
    lastUpdated: "December 2026",
    summary:
      "Personal use license, photo permissions, content guidelines, and the basics of ordering from us.",
    sections: [
      {
        heading: "Agreeing to These Terms",
        body: "By visiting our site or placing an order, you agree to these Terms of Service, our Privacy Policy, our Shipping and Delivery policy and our Returns, Exchanges and Cancellations policy.",
      },
      {
        heading: "Personal Use Only",
        body: "All Crafty Aura coloring books and single coloring pages are created for personal use only and may not be resold or redistributed commercially.",
      },
      {
        heading: "Custom Orders and Proofs",
        body: "Every book is made to order from the photos and instructions you provide. We prepare a design proof for your review, and your order is finalised only after you approve it. Please review your proof carefully, as set out in our Returns, Exchanges and Cancellations policy.",
      },
      {
        heading: "Artistic Simplification",
        body: "Line drawings are simplified by nature to make them enjoyable to color and may not capture every facial or background detail from the original photograph.",
      },
      {
        heading: "Photo Rights and Licensed Characters",
        body: "By submitting photos, you confirm that you own them or have the right to use them, and that you have permission from the people in them. If a child appears in a photo, you confirm that you are their parent or legal guardian.\n\nWe cannot accept requests featuring licensed characters, such as Disney, Marvel or other copyrighted franchises.",
      },
      {
        heading: "Your Photos and Our License to Use Them",
        body: "You keep ownership of your photos. By uploading them, you give us permission to use them only to create, check, print and deliver your order, as described in our Privacy Policy.",
      },
      {
        heading: "Content We Can Refuse",
        body: "We may decline or stop an order, and will tell you if we do, if the photos or instructions are unlawful, infringe someone else's rights, are hateful or abusive, are sexual or inappropriate in nature, or show people who have not agreed to be included.",
      },
      {
        heading: "Prices and Payment",
        body: "Prices are shown in US dollars. Shipping and taxes are shown at checkout. We may correct pricing errors and will tell you before going ahead with an order affected by one.",
      },
      {
        heading: "Limits on Our Responsibility",
        body: "We take care to make every book well, but to the extent the law allows, our responsibility for any order is limited to the amount you paid for it. Nothing in these terms limits any rights you have under the consumer laws where you live.",
      },
      {
        heading: "Changes to These Terms",
        body: "We may update these terms from time to time. The version on this page applies to orders placed while it is posted.",
      },
      {
        heading: "Contact Us",
        body: "Questions about these terms? Email craftyaura.com@gmail.com.",
      },
    ],
  },
] as const;
