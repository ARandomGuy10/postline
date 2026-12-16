import { describe, expect, it } from "vitest";
import { weekOf } from "./WeekStrip";
import { standouts } from "./DoingWell";
import type { Channel, MetricsRow } from "../../lib/api";

const ch = (days: [string, number, number][]): Channel => ({ accountId: "a", projectId: "p", projectName: "P", accent: "1", platform: "x", handle: "h", coveredUntil: null, days: days.map(([date, slots, scheduled]) => ({ date, slots, scheduled, approved: 0 })) });
const row = (postId: string, views: number): MetricsRow => ({ postId, projectId: "p", pipelineId: null, format: "text", hook: postId, score: null, postedAt: "", url: null, capturedAt: null, engagements: 0, engagementRate: null, impressions: null, reach: null, views, likes: null, replies: null, reposts: null, shares: null, clicks: null } as MetricsRow);

describe("Home week strip", () => {
  it("adds up every account per day and flags a day with any empty slot", () => {
    const w = weekOf([ch([["2026-12-16", 1, 1], ["2026-12-17", 1, 0]]), ch([["2026-12-16", 2, 2], ["2026-12-17", 1, 1]])]);
    expect(w).toEqual([{ date: "2026-12-16", out: 3, gap: false }, { date: "2026-12-17", out: 1, gap: true }]);
  });
});

describe("Doing well", () => {
  it("picks posts well above the median, best first, and needs three measured posts", () => {
    expect(standouts([row("a", 100), row("b", 400)])).toEqual([]);
    const s = standouts([row("a", 100), row("b", 100), row("c", 240), row("d", 130)]);
    expect(s.map((x) => [x.row.postId, x.ratio.toFixed(1)])).toEqual([["c", "2.1"]]);
  });
});
