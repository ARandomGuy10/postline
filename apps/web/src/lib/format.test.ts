import { describe, expect, it } from "vitest";
import { fmtAgo, fmtDay, plural, fmtCount } from "./format";

describe("format", () => {
  it("shows days in Amsterdam time", () => {
    // 23:30 UTC on Tue 9 Dec is already Thu 10 Dec in Amsterdam.
    expect(fmtDay("2026-12-09T23:30:00Z")).toBe("Thu 10 Dec");
    expect(fmtDay("2026-12-10")).toBe("Thu 10 Dec");
  });
  it("says how long ago", () => {
    const now = Date.parse("2026-12-04T12:00:00Z");
    expect(fmtAgo("2026-12-04T11:59:50Z", now)).toBe("Now");
    expect(fmtAgo("2026-12-04T11:56:00Z", now)).toBe("4 min ago");
    expect(fmtAgo("2026-12-04T09:00:00Z", now)).toBe("3 h ago");
  });
  it("pluralises", () => {
    expect(plural(1, "draft")).toBe("1 draft");
    expect(plural(9, "draft")).toBe("9 drafts");
  });
});

describe("fmtCount", () => {
  it("shortens big counts and says None for missing ones", () => {
    expect(fmtCount(940)).toBe("940");
    expect(fmtCount(1234)).toBe("1.2K");
    expect(fmtCount(null)).toBe("None");
  });
});
