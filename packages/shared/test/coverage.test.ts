import { describe, expect, it } from "vitest";
import { addDays, computeCoverage } from "../src/coverage";

const base = { today: "2026-12-04", horizonDays: 7, slotsPerDay: 2, scheduledDates: [] as (string | null)[], approvedCount: 0 };

describe("coverage", () => {
  it("is null when today has an empty slot", () => {
    expect(computeCoverage(base).coveredUntil).toBeNull();
    expect(computeCoverage({ ...base, scheduledDates: ["2026-12-04"] }).coveredUntil).toBeNull();
  });

  it("uses real dates: four posts on one day cover one day, not two", () => {
    const r = computeCoverage({ ...base, scheduledDates: ["2026-12-04", "2026-12-04", "2026-12-04", "2026-12-04"] });
    expect(r.coveredUntil).toBe("2026-12-04");
    expect(r.days[1]!.scheduled).toBe(0);
  });

  it("stops at the first gap even if later days are full", () => {
    const d = (k: number) => addDays("2026-12-04", k);
    const r = computeCoverage({ ...base, scheduledDates: [d(0), d(0), d(1), d(2), d(2)] });
    expect(r.coveredUntil).toBe(d(0));
    expect(r.days[1]).toMatchObject({ scheduled: 1, approved: 0 });
  });

  it("fills the earliest empty slots with approved posts", () => {
    const d = (k: number) => addDays("2026-12-04", k);
    const r = computeCoverage({ ...base, scheduledDates: [d(0), d(0), d(1)], approvedCount: 3 });
    expect(r.days.slice(0, 3).map((x) => [x.scheduled, x.approved])).toEqual([[2, 0], [1, 1], [0, 2]]);
    expect(r.coveredUntil).toBe(d(2));
  });

  it("places undated scheduler posts before approved ones", () => {
    const r = computeCoverage({ ...base, scheduledDates: [null], approvedCount: 1 });
    expect(r.days[0]).toMatchObject({ scheduled: 1, approved: 1 });
  });

  it("ignores posts outside the horizon", () => {
    expect(computeCoverage({ ...base, scheduledDates: ["2026-11-30", "2027-01-01"] }).days.every((x) => x.scheduled === 0)).toBe(true);
  });
});
