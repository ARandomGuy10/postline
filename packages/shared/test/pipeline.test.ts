import { describe, expect, it } from "vitest";
import { DEFAULT_PIPELINE, isDue, localSlot, nextRun, readPipeline } from "../src/pipeline";

const on = { ...DEFAULT_PIPELINE, schedule: { enabled: true, days: ["mon" as const, "thu" as const], hour: 8 } };

describe("pipeline", () => {
  it("reads the local weekday and hour across a timezone", () => {
    // 2026-12-07 is a Monday; 07:30 UTC is 08:30 in Amsterdam.
    expect(localSlot(new Date("2026-12-07T07:30:00Z"), "Europe/Amsterdam")).toEqual({ day: "mon", hour: 8 });
    expect(localSlot(new Date("2026-12-07T23:30:00Z"), "Europe/Amsterdam")).toEqual({ day: "tue", hour: 0 });
  });

  it("is due only on a chosen day and hour, and only when enabled", () => {
    expect(isDue(on, new Date("2026-12-07T07:30:00Z"), "Europe/Amsterdam")).toBe(true);
    expect(isDue(on, new Date("2026-12-07T08:30:00Z"), "Europe/Amsterdam")).toBe(false);
    expect(isDue(on, new Date("2026-12-08T07:30:00Z"), "Europe/Amsterdam")).toBe(false);
    expect(isDue(DEFAULT_PIPELINE, new Date("2026-12-07T07:30:00Z"), "Europe/Amsterdam")).toBe(false);
  });

  it("falls back to the default for missing or broken data", () => {
    expect(readPipeline(null)).toEqual(DEFAULT_PIPELINE);
    expect(readPipeline("{bad")).toEqual(DEFAULT_PIPELINE);
    expect(readPipeline(JSON.stringify({ ...on, draftsPerRun: 99 }))).toEqual(DEFAULT_PIPELINE);
    expect(readPipeline(JSON.stringify(on))).toEqual(on);
  });

  it("finds the next due hour, or none", () => {
    const p = { ...DEFAULT_PIPELINE, schedule: { enabled: true, days: ["thu" as const], hour: 8 } };
    // Mon 7 Dec 2026, 10:30 UTC; Thursday 08:00 in Amsterdam (UTC+1) is 07:00 UTC.
    expect(nextRun(p, new Date("2026-12-07T10:30:00Z"), "Europe/Amsterdam")?.toISOString()).toBe("2026-12-10T07:00:00.000Z");
    expect(nextRun(DEFAULT_PIPELINE, new Date(), "Europe/Amsterdam")).toBeNull();
  });
});
