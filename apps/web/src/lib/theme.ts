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
export const PALETTES = [
  { id: "graphite", label: "Graphite" },
  { id: "ocean", label: "Ocean" },
  { id: "plum", label: "Plum" },
  { id: "forest", label: "Forest" },
  { id: "dune", label: "Dune" },
  { id: "ember", label: "Ember" },
] as const;
export const GRADIENTS = [
  { id: "mesh", label: "Mesh" },
  { id: "linear", label: "Linear" },
  { id: "radial", label: "Radial" },
  { id: "solid", label: "Solid" },
] as const;
export const ACCENTS = [
  { id: "coral", label: "Coral" },
  { id: "blue", label: "Blue" },
  { id: "violet", label: "Violet" },
  { id: "pink", label: "Pink" },
  { id: "green", label: "Green" },
  { id: "graphite", label: "Graphite" },
] as const;
export const SURFACES = [
  { value: "clear", label: "Clear" },
  { value: "frosted", label: "Frosted" },
  { value: "solid", label: "Solid" },
] as const;

export const RUN_VISUALS = [
  { value: "symbiote", label: "Symbiote" },
  { value: "reactor", label: "Reactor" },
  { value: "sphere", label: "Dot sphere" },
] as const;

export type Style = (typeof STYLES)[number]["value"];
export type Mode = (typeof MODES)[number]["value"];
export type Palette = (typeof PALETTES)[number]["id"];
export type Gradient = (typeof GRADIENTS)[number]["id"];
export type Accent = (typeof ACCENTS)[number]["id"];
export type Surface = (typeof SURFACES)[number]["value"];
export type RunVisual = (typeof RUN_VISUALS)[number]["value"];

export interface Appearance {
  style: Style;
  mode: Mode;
  palette: Palette;
  gradient: Gradient;
  accent: Accent;
  surface: Surface;
  /** Direction of the background gradient in degrees (0 = towards the top, clockwise). */
  angle: number;
  /** What the live run view animates around its pipeline. */
  runVisual: RunVisual;
}

export const DEFAULT_APPEARANCE: Appearance = { style: "glass", mode: "dark", palette: "graphite", gradient: "mesh", accent: "coral", surface: "frosted", angle: 150, runVisual: "symbiote" };
const KEY = "pl-appearance";
const EVENT = "pl-appearance";

function oneOf<T extends string>(v: unknown, list: readonly { value?: string; id?: string }[], fallback: T): T {
  return list.some((o) => (o.value ?? o.id) === v) ? (v as T) : fallback;
}

// Earlier builds saved a "wallpaper" tint and glass/solid flags; map them to the new fields.
const OLD_WALLPAPER: Record<string, Palette> = { ash: "graphite", sand: "dune", sage: "forest", tide: "ocean", dusk: "plum", ember: "ember" };
type Saved = Partial<Appearance> & { wallpaper?: string; glass?: string; solid?: boolean };

/** Reads the saved appearance, ignoring anything unknown (and migrating older saved values). */
export function loadAppearance(): Appearance {
  const d = DEFAULT_APPEARANCE;
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const a = JSON.parse(raw) as Saved;
      const oldSurface = a.solid ? "solid" : a.glass === "clear" ? "clear" : undefined;
      return {
        style: oneOf(a.style, STYLES, d.style),
        mode: oneOf(a.mode, MODES, d.mode),
        palette: oneOf(a.palette ?? OLD_WALLPAPER[a.wallpaper ?? ""], PALETTES, d.palette),
        gradient: oneOf(a.gradient, GRADIENTS, d.gradient),
        accent: oneOf(a.accent, ACCENTS, d.accent),
        surface: oneOf(a.surface ?? oldSurface, SURFACES, d.surface),
        angle: normAngle(a.angle),
        runVisual: oneOf(a.runVisual, RUN_VISUALS, d.runVisual),
      };
    }
    const old = localStorage.getItem("pl-theme");
    if (old === "lightbox-light") return { ...d, style: "lightbox", mode: "light" };
  } catch { /* private mode or bad JSON */ }
  return d;
}

/** Whole degrees in 0..359; anything else falls back to the default. */
export function normAngle(v: unknown): number {
  return typeof v === "number" && Number.isFinite(v) ? ((Math.round(v) % 360) + 360) % 360 : DEFAULT_APPEARANCE.angle;
}

/**
 * CSS variables that point the background along `angle`: the linear gradient's direction, the radial
 * gradient's centre (where the light comes from) and the three mesh colour spots, turned around the middle.
 * index.html has a copy of this for the first paint; keep them in step.
 */
export function angleVars(angle: number): Record<string, string> {
  const r = (angle * Math.PI) / 180;
  const d = ((angle - 150) * Math.PI) / 180;
  const spot = (x: number, y: number): [number, number] => [50 + x * Math.cos(d) - y * Math.sin(d), 50 + x * Math.sin(d) + y * Math.cos(d)];
  const pct = (n: number) => `${n.toFixed(1)}%`;
  const vars: Record<string, string> = {
    "--wall-angle": `${angle}deg`,
    "--wall-rx": pct(50 - 56 * Math.sin(r)),
    "--wall-ry": pct(50 + 56 * Math.cos(r)),
  };
  ([[-44, -50], [50, -32], [5, 58]] as const).forEach(([x, y], i) => {
    const [px, py] = spot(x, y);
    vars[`--wall-x${i + 1}`] = pct(px);
    vars[`--wall-y${i + 1}`] = pct(py);
  });
  return vars;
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
  el.palette = a.palette;
  el.gradient = a.gradient;
  el.accent = a.accent;
  el.glass = a.surface === "clear" ? "clear" : "tinted";
  el.solid = String(a.surface === "solid");
  const style = document.documentElement.style;
  for (const [k, v] of Object.entries(angleVars(a.angle))) style.setProperty(k, v);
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
