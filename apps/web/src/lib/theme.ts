// Appearance: one object saved in localStorage and mirrored as data-* attributes on <html>.
// themes.css holds every value; this file only decides which attributes are set.
// index.html runs a copy of `resolve` before React loads, so the first paint is right.
import { useSyncExternalStore } from "react";

export const STYLES = [
  { value: "glass", label: "Glass" },
  { value: "lightbox", label: "Lightbox" },
] as const;
export const MODES = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "auto", label: "Auto" },
] as const;
export const WALLPAPERS = [
  { id: "ash", label: "Ash" },
  { id: "sand", label: "Sand" },
  { id: "sage", label: "Sage" },
  { id: "tide", label: "Tide" },
  { id: "dusk", label: "Dusk" },
  { id: "ember", label: "Ember" },
] as const;
export const ACCENTS = [
  { id: "coral", label: "Coral" },
  { id: "blue", label: "Blue" },
  { id: "violet", label: "Violet" },
  { id: "pink", label: "Pink" },
  { id: "green", label: "Green" },
  { id: "graphite", label: "Graphite" },
] as const;
export const GLASS = [
  { value: "clear", label: "Clear" },
  { value: "tinted", label: "Tinted" },
] as const;

export type Style = (typeof STYLES)[number]["value"];
export type Mode = (typeof MODES)[number]["value"];
export type Wallpaper = (typeof WALLPAPERS)[number]["id"];
export type Accent = (typeof ACCENTS)[number]["id"];
export type Glass = (typeof GLASS)[number]["value"];

export interface Appearance {
  style: Style;
  mode: Mode;
  wallpaper: Wallpaper;
  accent: Accent;
  glass: Glass;
  solid: boolean;
}

export const DEFAULT_APPEARANCE: Appearance = { style: "glass", mode: "dark", wallpaper: "ash", accent: "coral", glass: "tinted", solid: false };
const KEY = "pl-appearance";
const EVENT = "pl-appearance";

function oneOf<T extends string>(v: unknown, list: readonly { value?: string; id?: string }[], fallback: T): T {
  return list.some((o) => (o.value ?? o.id) === v) ? (v as T) : fallback;
}

/** Reads the saved appearance, ignoring anything unknown (and migrating the old pl-theme value). */
export function loadAppearance(): Appearance {
  const d = DEFAULT_APPEARANCE;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const a = JSON.parse(raw) as Partial<Appearance>;
      return {
        style: oneOf(a.style, STYLES, d.style),
        mode: oneOf(a.mode, MODES, d.mode),
        wallpaper: oneOf(a.wallpaper, WALLPAPERS, d.wallpaper),
        accent: oneOf(a.accent, ACCENTS, d.accent),
        glass: oneOf(a.glass, GLASS, d.glass),
        solid: a.solid === true,
      };
    }
    const old = localStorage.getItem("pl-theme");
    if (old === "lightbox-light") return { ...d, style: "lightbox", mode: "light" };
  } catch { /* private mode or bad JSON */ }
  return d;
}

const darkQuery = () => (typeof matchMedia === "function" ? matchMedia("(prefers-color-scheme: dark)") : null);

/** The data-theme value for an appearance: style plus resolved light or dark. */
export function resolveTheme(a: Appearance, systemDark = darkQuery()?.matches ?? true): string {
  const dark = a.mode === "auto" ? systemDark : a.mode === "dark";
  return `${a.style}-${dark ? "dark" : "light"}`;
}

export function applyAppearance(a: Appearance) {
  const el = document.documentElement.dataset;
  el.theme = resolveTheme(a);
  el.wallpaper = a.wallpaper;
  el.accent = a.accent;
  el.glass = a.glass;
  el.solid = String(a.solid);
}

let current: Appearance | null = null;
function get(): Appearance {
  return (current ??= loadAppearance());
}

export function setAppearance(patch: Partial<Appearance>) {
  current = { ...get(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(current)); } catch { /* private mode */ }
  applyAppearance(current);
  window.dispatchEvent(new Event(EVENT));
}

/** Applies the saved appearance and follows the system setting while mode is Auto. Call once at start. */
export function initAppearance() {
  applyAppearance(get());
  darkQuery()?.addEventListener("change", () => {
    if (get().mode === "auto") applyAppearance(get());
  });
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

export function useAppearance(): Appearance {
  return useSyncExternalStore(subscribe, get, () => DEFAULT_APPEARANCE);
}
