import { describe, expect, it } from "vitest";
import { verdict, weakestPart } from "./score";

describe("score helpers", () => {
  it("names the verdict against the bar", () => {
    expect(verdict(90, 70)).toBe("Strong");
    expect(verdict(78, 70)).toBe("Good");
    expect(verdict(64, 70)).toBe("Close");
    expect(verdict(40, 70)).toBe("Weak");
  });
  it("finds the weakest part by share of its max", () => {
    const p = (key: string, points: number, max: number) => ({ key, label: key, points, max, reason: "" });
    const s = { total: 0, ruleCheck: { passed: true, failures: [] }, breakdown: [p("hook", 21, 25), p("clarity", 5, 10), p("novelty", 9, 15)] };
    expect(weakestPart(s)?.key).toBe("clarity");
  });
});
