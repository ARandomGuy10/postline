import { describe, expect, it } from "vitest";
import { fmtTokens, readRunUsage, runCostLine } from "../src/usage";

describe("run usage", () => {
  it("formats token counts compactly", () => {
    expect([999, 1000, 1250, 9999, 182_400, 3_400_000].map(fmtTokens)).toEqual(["999", "1k", "1.3k", "10k", "182k", "3.4M"]);
  });
  it("reads only valid usage", () => {
    expect(readRunUsage('{"source":"api","inputTokens":1,"outputTokens":2}')).toMatchObject({ cacheReadTokens: 0 });
    expect(readRunUsage('{"source":"x"}')).toBeNull();
    expect(readRunUsage("not json")).toBeNull();
  });
  it("says tiny costs plainly and prefers Claude Code's own time", () => {
    const u = JSON.stringify({ source: "claude-code", inputTokens: 10, outputTokens: 20, costUsd: 0.004, durationMs: 30_000 });
    expect(runCostLine({ started_at: "2026-12-11T08:00:00Z", finished_at: "2026-12-11T09:00:00Z", usage_json: u })).toBe("1 min, 30 tokens, under $0.01 at API prices");
  });
});
