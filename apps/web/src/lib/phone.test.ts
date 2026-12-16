import { describe, expect, it } from "vitest";
import { emptyDays } from "./phone";

const day = (date: string, slots: number, scheduled = 0, approved = 0) => ({ date, slots, scheduled, approved });

describe("emptyDays", () => {
  it("lists days in the next week with an open slot on any channel, once each, in order", () => {
    const channels = [
      { days: [day("2026-12-16", 1, 1), day("2026-12-18", 1), day("2026-12-17", 2, 1)] },
      { days: [day("2026-12-18", 1), day("2026-12-19", 1, 0, 1), day("2026-12-24", 1)] },
    ];
    expect(emptyDays(channels, "2026-12-16")).toEqual(["2026-12-17", "2026-12-18"]);
  });
  it("ignores days without slots and days before today", () => {
    expect(emptyDays([{ days: [day("2026-12-15", 1), day("2026-12-16", 0)] }], "2026-12-16")).toEqual([]);
  });
});
