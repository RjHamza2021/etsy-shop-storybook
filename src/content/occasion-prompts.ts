/**
 * Occasion-driven AI prompts (DEMO CONTENT).
 * Each occasion supplies a base prompt and a list of page "scenes". The page builder cycles through
 * the scenes to fill the chosen page count (12 / 24 / 36 / 48). In the live version the core plugin
 * will send these prompts, plus the customer's photo, to the image model.
 */
export interface OccasionPrompt {
  basePrompt: string;
  scenes: readonly string[];
}

export const PROMPT_STYLE_RULES =
  "Clean black-and-white coloring book line art, bold even outlines, white background, no shading or grey fill, keep the real faces and features recognisable, US Letter portrait page.";

export const CUSTOM_OCCASION_SLUG = "custom-occasion";
export const CUSTOM_OCCASION_NAME = "Custom Occasion";

export const OCCASION_PROMPTS: Readonly<Record<string, OccasionPrompt>> = {
  birthday: {
    basePrompt: "Turn the photo into a birthday coloring page",
    scenes: [
      "Portrait framed by balloons and streamers",
      "Posing beside a birthday cake with candles",
      "Surrounded by wrapped presents",
      "Wearing a party hat with confetti",
      "Under a banner with space for the name",
      "Close-up smile with stars and bunting",
    ],
  },
  "first-birthday": {
    basePrompt: "Turn the baby photo into a gentle first-birthday coloring page",
    scenes: [
      "Baby with a big number one and balloons",
      "Smash cake moment with sprinkles",
      "Surrounded by soft toys and blocks",
      "Crown and bunting with stars",
      "Peekaboo portrait in a flower frame",
      "Milestone keepsake with moon and clouds",
    ],
  },
  christmas: {
    basePrompt: "Turn the photo into a festive Christmas coloring page",
    scenes: [
      "Beside a decorated Christmas tree",
      "Wearing a Santa hat among snowflakes",
      "Hanging stockings by the fireplace",
      "Holly and ornament border",
      "Gingerbread and candy canes frame",
      "Snowy village scene behind the subject",
    ],
  },
  "wedding-and-couples": {
    basePrompt: "Turn the couple photo into an elegant romantic coloring page",
    scenes: [
      "Couple framed by an arch of flowers",
      "Rings and hearts border",
      "Dancing together with floral swirls",
      "Close portrait with lace pattern",
      "Bouquet and doves",
      "Anniversary scene with a heart and date banner",
    ],
  },
  retirement: {
    basePrompt: "Turn the photo into a light-hearted retirement coloring page",
    scenes: [
      "Relaxing in a hammock under palm trees",
      "Favourite hobby tools around the portrait",
      "Travel map with landmarks",
      "Garden scene with flowers",
      "Beach chair and sunshine",
      "Banner reading Happy Retirement",
    ],
  },
  "pet-portrait": {
    basePrompt: "Turn the pet photo into a detailed pet portrait coloring page",
    scenes: [
      "Pet portrait with a paw-print border",
      "Playing with a favourite toy",
      "Sitting in a garden of flowers",
      "Wearing a bandana among stars",
      "Sleepy pet on a cosy cushion",
      "Pet with bones, bowls and hearts",
    ],
  },
  "family-keepsake": {
    basePrompt: "Turn the family photo into a warm keepsake coloring page",
    scenes: [
      "Family portrait in a heart frame",
      "Everyone together under a big tree",
      "Picnic scene with patterns",
      "Home sweet home banner",
      "Holiday trip with suitcase and landmarks",
      "Hand-in-hand silhouettes with flowers",
    ],
  },
  "best-friends-and-squads": {
    basePrompt: "Turn the group photo into a fun friends coloring page",
    scenes: [
      "Group portrait with stars and doodles",
      "Adventure scene with a road trip van",
      "Friendship banner with hearts",
      "Party lights and music notes",
      "Team name in bubble letters",
      "Camping scene under the moon",
    ],
  },
  "story-coloring-book-for-kids": {
    basePrompt: "Turn the child's photo into a storybook adventure coloring page",
    scenes: [
      "Hero in a magical forest",
      "Exploring a castle on a hill",
      "Flying over clouds on a friendly dragon",
      "Under the sea with colourful fish",
      "Space adventure with planets",
      "Happy ending with a rainbow",
    ],
  },
  "single-coloring-page": {
    basePrompt: "Turn the photo into a single detailed coloring page",
    scenes: ["Detailed portrait with a decorative pattern border"],
  },
  "photo-to-coloring-book": {
    basePrompt: "Turn each photo into a faithful coloring page",
    scenes: [
      "Faithful line-art version of the photo",
      "Photo with a simple decorative border",
      "Photo with a soft pattern background",
      "Close-up crop with extra detail",
      "Photo with flowers and stars",
      "Photo with a clean plain background",
    ],
  },
};

export interface PagePlan {
  pageNumber: number;
  photoIndex: number;
  scene: string;
  prompt: string;
}

export function buildPagePlan(
  slug: string,
  pageCount: number,
  photoCount: number,
  notes: string,
  customPrompt = "",
): PagePlan[] {
  const entry = OCCASION_PROMPTS[slug] ?? OCCASION_PROMPTS["photo-to-coloring-book"];
  if (!entry) return [];
  const safePhotos = Math.max(1, photoCount);
  return Array.from({ length: pageCount }, (_, index) => {
    const isCustom = slug === CUSTOM_OCCASION_SLUG && customPrompt.trim().length > 0;
    const scene = isCustom
      ? customPrompt.trim()
      : (entry.scenes[index % entry.scenes.length] ?? "Faithful line-art version of the photo");
    const extra = notes.trim() ? ` Customer notes: ${notes.trim()}.` : "";
    return {
      pageNumber: index + 1,
      photoIndex: index % safePhotos,
      scene,
      prompt: `${isCustom ? "Turn the photo into a custom occasion coloring page" : entry.basePrompt}. Scene: ${scene}. ${PROMPT_STYLE_RULES}${extra}`,
    };
  });
}
