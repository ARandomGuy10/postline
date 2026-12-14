import { describe, expect, it } from "vitest";
import { newPath, visibleNav } from "./nav";

const go = (section: string, qs = "") => {
  const r = newPath(section, new URLSearchParams(qs));
  const q = r.params.toString();
  return q ? `${r.path}?${q}` : r.path;
};

describe("old addresses", () => {
  it("send each old tab to its new home, keeping the query", () => {
    expect(go("today")).toBe("home");
    expect(go("board", "post=1")).toBe("plan?post=1&view=board");
    expect(go("calendar")).toBe("plan?view=calendar");
    expect(go("results")).toBe("learn");
  });
  it("split Studio by tab", () => {
    expect(go("studio", "tab=notes")).toBe("ideas");
    expect(go("studio", "tab=project")).toBe("settings?tab=project");
    expect(go("studio", "tab=pipeline&pipeline=p1")).toBe("make?tab=recipes&pipeline=p1");
    expect(go("studio", "tab=live&runlog=r1")).toBe("make?tab=live&runlog=r1");
    expect(go("studio")).toBe("make");
  });
});

describe("visibleNav", () => {
  it("keeps Home and drops parts that are off", () => {
    expect(visibleNav((p) => p !== "library" && p !== "learn").map((n) => n.to)).toEqual(["home", "ideas", "make", "plan"]);
  });
});
