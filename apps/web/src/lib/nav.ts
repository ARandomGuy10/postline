import type { IconName } from "../components/ui";

/** A part of the creator journey that has its own tab. Make is always on; the others can be switched off. */
export type Part = "ideas" | "library" | "make" | "plan" | "learn";

export interface NavItem { to: string; icon: IconName; label: string; part?: Part }

/** The main tabs, in journey order: catch ideas, keep your footage, make things, plan them, learn from them. */
export const NAV: readonly NavItem[] = [
  { to: "home", icon: "home", label: "Home" },
  { to: "ideas", icon: "bulb", label: "Ideas", part: "ideas" },
  { to: "library", icon: "film", label: "Library", part: "library" },
  { to: "make", icon: "studio", label: "Make", part: "make" },
  { to: "plan", icon: "calendar", label: "Plan", part: "plan" },
  { to: "learn", icon: "results", label: "Learn", part: "learn" },
];

/** The tabs to show: Home, plus every part that is switched on. */
export const visibleNav = (on: (p: Part) => boolean): NavItem[] => NAV.filter((n) => !n.part || on(n.part));

/**
 * Old addresses (bookmarks, links in to-dos and older builds) and where they live now.
 * Studio was split: its Live and Pipelines tabs are Make, Notes is Ideas, Project settings is in Settings.
 */
export function newPath(section: string, params: URLSearchParams): { path: string; params: URLSearchParams } {
  const p = new URLSearchParams(params);
  const tab = p.get("tab");
  switch (section) {
    case "today":
      return { path: "home", params: p };
    case "board":
    case "calendar":
      p.set("view", section);
      return { path: "plan", params: p };
    case "results":
      return { path: "learn", params: p };
    case "studio":
      if (tab === "notes") { p.delete("tab"); return { path: "ideas", params: p }; }
      if (tab === "project") return { path: "settings", params: p };
      if (tab === "pipeline") p.set("tab", "recipes");
      return { path: "make", params: p };
    default:
      return { path: "home", params: p };
  }
}

/** Sections that moved, so old links keep working. */
export const MOVED = ["today", "board", "calendar", "results", "studio"] as const;
