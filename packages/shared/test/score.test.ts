import { describe, expect, it } from "vitest";
import { computeScore, passesThreshold, scoreInputSchema, type ScoreInput } from "../src/score";

const parts = (points: Record<string, number>): ScoreInput["breakdown"] =>
  Object.entries(points).map(([key, p]) => ({ key: key as ScoreInput["breakdown"][number]["key"], points: p, reason: "r" }));

const full = { hook: 25, themeFit: 20, formatFit: 15, novelty: 15, pastWinners: 15, clarity: 10 };

describe("score", () => {
  it("sums parts to 100 at most", () => {
    const r = computeScore({ breakdown: parts(full), ruleCheck: { passed: true, failures: [] } });
    expect(r.total).toBe(100);
  });

  it("clamps parts to their server-side max", () => {
    const r = computeScore({ breakdown: parts({ ...full, hook: 999 }), ruleCheck: { passed: true, failures: [] } });
    expect(r.breakdown.find((p) => p.key === "hook")?.points).toBe(25);
    expect(r.total).toBe(100);
  });

  it("caps at 49 when the rule check fails", () => {
    const r = computeScore({ breakdown: parts(full), ruleCheck: { passed: false, failures: ["guaranteed returns"] } });
    expect(r.total).toBe(49);
    expect(passesThreshold(r, 40)).toBe(false);
  });

  it("checks threshold", () => {
    const r = computeScore({
      breakdown: parts({ hook: 20, themeFit: 15, formatFit: 10, novelty: 10, pastWinners: 10, clarity: 5 }),
      ruleCheck: { passed: true, failures: [] },
    });
    expect(r.total).toBe(70);
    expect(passesThreshold(r, 70)).toBe(true);
    expect(passesThreshold(r, 71)).toBe(false);
  });

  it("schema rejects missing or duplicate parts", () => {
    const five = parts(full).slice(0, 5);
    expect(scoreInputSchema.safeParse({ breakdown: five, ruleCheck: { passed: true } }).success).toBe(false);
    const dup = [...five, five[0]!];
    const parsed = scoreInputSchema.safeParse({ breakdown: dup, ruleCheck: { passed: true } });
    expect(parsed.success).toBe(true); // length passes, computeScore catches it
    expect(() => computeScore(parsed.data!)).toThrow(/Missing score part/);
  });
});
