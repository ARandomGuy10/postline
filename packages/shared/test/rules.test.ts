import { describe, expect, it } from "vitest";
import { projectRulesSchema } from "../src/rules";
import { ulid } from "../src/ids";

describe("rules", () => {
  it("accepts the NetWorthTrackr seed rules and fills platform defaults", () => {
    const r = projectRulesSchema.parse({
      persona: { name: "Emma", note: "Amsterdam-based professional" },
      tone: "Plain, calm, numbers first",
      currencies: { default: ["EUR", "USD", "GBP"], occasional: ["INR"] },
      cadence: { perDay: 2, mix: { video: 1, image: 1 }, useSchedulerSlots: true },
      visuals: "Look like the app UI",
      themes: ["milestones"],
      banned: ["guaranteed returns"],
      links: { site: "", linkPlacement: "first reply" },
      hashtags: { max: 1 },
    });
    expect(r.platforms.x.maxChars).toBe(280);
    expect(r.cadence.mix.text).toBe(0);
  });

  it("defaults product facts to none and caps them", () => {
    const base = { persona: { name: "A", note: "" }, tone: "", currencies: { default: [], occasional: [] }, cadence: { perDay: 1, mix: {}, useSchedulerSlots: true }, visuals: "", themes: [], banned: [], links: { site: "", linkPlacement: "none" }, hashtags: { max: 0 } };
    expect(projectRulesSchema.parse(base).facts).toEqual([]);
    expect(projectRulesSchema.parse({ ...base, facts: [" Pro is 8 EUR a month "] }).facts).toEqual(["Pro is 8 EUR a month"]);
    expect(projectRulesSchema.safeParse({ ...base, facts: ["x".repeat(301)] }).success).toBe(false);
    expect(projectRulesSchema.safeParse({ ...base, facts: Array.from({ length: 41 }, (_, i) => `fact ${i}`) }).success).toBe(false);
  });

  it("rejects bad currency codes", () => {
    const bad = projectRulesSchema.safeParse({ currencies: { default: ["euro"], occasional: [] } });
    expect(bad.success).toBe(false);
  });
});

describe("ulid", () => {
  it("is 26 chars and sorts by time", () => {
    const a = ulid(1_000);
    const b = ulid(2_000);
    expect(a).toHaveLength(26);
    expect(a < b).toBe(true);
  });
});
