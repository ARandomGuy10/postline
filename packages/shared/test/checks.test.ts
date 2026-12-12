import { describe, expect, it } from "vitest";
import { guardrailCheck, needsMedia, postChecks } from "../src/checks";
import { defaultProjectRules } from "../src/rules";

const rules = { ...defaultProjectRules("Acme"), banned: ["guaranteed returns"] };

describe("guardrailCheck", () => {
  it("passes a clean post", () => {
    expect(guardrailCheck("Tracked my net worth for a year. Here is what moved it.", rules, "x")).toEqual({ passed: true, failures: [] });
  });

  it("flags length, hashtags, links in the body and never-say phrases", () => {
    const text = `${"a".repeat(270)} #one #two https://acme.test Guaranteed returns`;
    const r = guardrailCheck(text, rules, "x");
    expect(r.passed).toBe(false);
    expect(r.failures).toEqual([
      expect.stringContaining("over X's limit of 280"),
      "2 hashtags, this project allows 1",
      "Has a link in the post, and this project puts links in the first reply",
      'Says "guaranteed returns", which is on the never-say list',
    ]);
  });

  it("uses the platform's own limit and skips length with no platform", () => {
    const long = "a".repeat(400);
    expect(guardrailCheck(long, rules, "linkedin").passed).toBe(true);
    expect(guardrailCheck(long, rules, null).passed).toBe(true);
  });

  it("allows links in the body when the project says so", () => {
    expect(guardrailCheck("See https://acme.test", { ...rules, links: { site: "", linkPlacement: "body" } }, "x").passed).toBe(true);
  });

  it("adds the slop check", () => {
    expect(postChecks("This is a game-changer.", rules, "x").slop.map((f) => f.match)).toEqual(["game-changer"]);
  });
});

describe("needsMedia", () => {
  it("is true only for image, video and carousel posts with no file", () => {
    expect(needsMedia("image", 0)).toBe(true);
    expect(needsMedia("video", 0)).toBe(true);
    expect(needsMedia("carousel", 0)).toBe(true);
    expect(needsMedia("image", 1)).toBe(false);
    expect(needsMedia("text", 0)).toBe(false);
    expect(needsMedia("thread", 0)).toBe(false);
  });
});

describe("code checks", () => {
  it("flags currencies the project doesn't use, and lists failures per check kind", async () => {
    const { codeCheckFailures, currenciesIn, guardrailCheck, postChecks } = await import("../src/checks");
    expect(currenciesIn("Saved €40 and 20 GBP, $5")).toEqual(["EUR", "GBP"]);
    const base = defaultProjectRules("Acme");
    const rules = { ...base, banned: [], links: { ...base.links, linkPlacement: "body" as const }, currencies: { default: ["EUR"], occasional: [] } };
    expect(guardrailCheck("Saved £40", rules).failures).toEqual(["Uses GBP, which isn't one of this project's currencies (EUR)"]);
    const checks = postChecks("Let's delve into £40", rules);
    expect(codeCheckFailures(checks, ["rules"])).toHaveLength(1);
    expect(codeCheckFailures(checks, ["slop"])[0]).toContain("Reads as AI-written");
    expect(codeCheckFailures(checks, ["rules", "slop"])).toHaveLength(2);
  });
});
