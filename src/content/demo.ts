/**
 * Demo-only content for the homepage "order journey" walkthrough.
 * Nothing here talks to a server: AI creation, team check, approval and printing are simulated.
 * Later, the core plugin (WordPress + WooCommerce + AI + Lulu) will supply real order status.
 */
export interface JourneyStage {
  id: "upload" | "ai" | "check" | "approve" | "print";
  label: string;
  title: string;
  description: string;
}

export const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    id: "upload",
    label: "Upload",
    title: "You upload your photos",
    description: "Add up to 10 clear photos, a cover message and any page notes.",
  },
  {
    id: "ai",
    label: "AI creation",
    title: "AI turns your photo into line art",
    description: "Our AI tools convert each photo into a clean black-and-white coloring page.",
  },
  {
    id: "check",
    label: "Team check",
    title: "Our team checks every page",
    description: "A person reviews each page for clarity, quality and rights before you see it.",
  },
  {
    id: "approve",
    label: "Your approval",
    title: "You review and approve the proof",
    description: "Approve it, or ask for a change. Nothing is finalised until you say so.",
  },
  {
    id: "print",
    label: "Print & ship",
    title: "We print and ship, or send your PDF",
    description: "Digital orders get a 300 DPI PDF. Printed books are made by our print partner.",
  },
] as const;

export const TEAM_CHECKLIST = [
  "Faces and details are clear",
  "No licensed characters",
  "Page size is US Letter at 300 DPI",
] as const;

export const AI_DEMO_DURATION_MS = 3200;
