import { describe, expect, it } from "vitest";
import { buildPagePlan, CUSTOM_OCCASION_SLUG } from "@/content/occasion-prompts";

describe("Custom occasion page plans", () => {
  it("uses the customer's occasion prompt for every planned page", () => {
    const prompt = "Graduation celebration with a cap and diploma";
    const plan = buildPagePlan(CUSTOM_OCCASION_SLUG, 12, 2, "Include flowers", prompt);
    expect(plan).toHaveLength(12);
    for (const page of plan) {
      expect(page.scene).toBe(prompt);
      expect(page.prompt).toContain(prompt);
      expect(page.prompt).toContain("Include flowers");
    }
    expect(plan[0]?.photoIndex).toBe(0);
    expect(plan[1]?.photoIndex).toBe(1);
  });

  it("keeps predefined occasion scenes when no custom occasion is selected", () => {
    const plan = buildPagePlan("birthday", 12, 1, "", "Graduation");
    expect(plan[0]?.scene).toBe("Portrait framed by balloons and streamers");
    expect(plan[0]?.prompt).not.toContain("Graduation");
  });
});
