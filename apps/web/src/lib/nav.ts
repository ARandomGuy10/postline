import type { IconName } from "../components/ui";

/** A part of the creator journey that has its own tab. Make is always on; the others can be switched off. */
export type Part = "ideas" | "library" | "make" | "plan" | "learn";

/** The phase a tab belongs to; the sidebar groups tabs under these headings. Home stands alone. */
export type Phase = "collect" | "create" | "grow";
export const PHASES: readonly { id: Phase; label: string }[] = [
  { id: "collect", label: "Collect" },
  { id: "create", label: "Create" },
  { id: "grow", label: "Grow" },
];

export interface NavItem { to: string; icon: IconName; label: string; part?: Part; phase?: Phase }

/**
 * The main tabs, in journey order and grouped by phase: Home, then Collect (catch ideas, keep your
 * footage), Create (recipes make things, you review them) and Grow (plan them, learn from them).
 * The Make route shows as Recipes. Review is always on, like Recipes.
 */
export const NAV: readonly NavItem[] = [
  { to: "home", icon: "home", label: "Home" },
  { to: "ideas", icon: "bulb", label: "Ideas", part: "ideas", phase: "collect" },
  { to: "library", icon: "film", label: "Library", part: "library", phase: "collect" },
  { to: "make", icon: "studio", label: "Recipes", part: "make", phase: "create" },
  { to: "review", icon: "review", label: "Review", phase: "create" },
  { to: "plan", icon: "calendar", label: "Plan", part: "plan", phase: "grow" },
  { to: "learn", icon: "results", label: "Learn", part: "learn", phase: "grow" },
];

/** The tabs to show: Home, Review, plus every part that is switched on. */
export const visibleNav = (on: (p: Part) => boolean): NavItem[] => NAV.filter((n) => !n.part || on(n.part));

/** The visible tabs as sidebar sections: Home alone first, then each phase that has a tab left. */
export function navGroups(items: readonly NavItem[]): { phase: (typeof PHASES)[number] | null; items: NavItem[] }[] {
  const groups: { phase: (typeof PHASES)[number] | null; items: NavItem[] }[] = [{ phase: null, items: items.filter((n) => !n.phase) }];
  for (const p of PHASES) {
    const inPhase = items.filter((n) => n.phase === p.id);
    if (inPhase.length) groups.push({ phase: p, items: inPhase });
  }
  return groups;
}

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
