// Appearance: one object saved in localStorage and mirrored as data-* attributes on <html>.
// themes.css holds every value; this file only decides which attributes are set.
// index.html runs a copy of `resolve` before React loads, so the first paint is right.
import { useSyncExternalStore } from "react";

export const STYLES = [
  { value: "full", label: "Full wallpaper", detail: "Glass over a full-screen photo" },
  { value: "drawn", label: "Drawn", detail: "Smoked glass over a drawn landscape" },
  { value: "window", label: "Window", detail: "Wallpaper on top, calm below" },
  { value: "desk", label: "Desk", detail: "The app as a window on your desk" },
  { value: "duotone", label: "Duotone", detail: "Wallpaper in your accent colour" },
  { value: "glass", label: "Glass", detail: "Frosted panels over a colour gradient" },
  { value: "lightbox", label: "Lightbox", detail: "Graphite room, posts on lit paper" },
] as const;

/** Styles drawn over a wallpaper photo. Glass and Lightbox use the palette gradient instead. */
export const WALL_STYLES: readonly string[] = ["full", "drawn", "window", "desk", "duotone"];
/** Wallpaper styles whose panels are see-through glass; the others always use solid panels. */
export const GLASS_WALL_STYLES: readonly string[] = ["full", "drawn"];

/**
 * Wallpapers that ship with the app, in apps/web/public/wallpapers (WebP, ~1600 px wide;
 * higher-resolution files can replace them under the same names). The Auto accent of each
 * lives in themes.css ([data-wp]). "upload" is the owner's own photo, kept in D1.
 */
export const WALLPAPERS = [
  { id: "darkroom", label: "Darkroom" },
  { id: "paper", label: "Paper" },
  { id: "window-light", label: "Window light" },
  { id: "dunes", label: "Dunes" },
  { id: "coast", label: "Coast" },
  { id: "night-desert", label: "Night desert" },
  { id: "glass", label: "Glass" },
  { id: "concrete", label: "Concrete" },
  // Drawn in code (the first Home mockups), the default set for the Drawn style.
  { id: "dusk-hills", label: "Dusk", drawn: true },
  { id: "fjord", label: "Fjord", drawn: true },
  { id: "shore", label: "Shore", drawn: true },
  { id: "contours", label: "Contours", drawn: true },
] as const;
/** The drawn wallpapers; picking the Drawn style over a photo switches to the first of these. */
export const DRAWN_WALLPAPERS: readonly string[] = WALLPAPERS.filter((w) => "drawn" in w).map((w) => w.id);
export type BuiltInWallpaper = (typeof WALLPAPERS)[number]["id"];
export type Wallpaper = BuiltInWallpaper | "upload" | "none";
const WALLPAPER_IDS: readonly string[] = [...WALLPAPERS.map((w) => w.id), "upload", "none"];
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
  { id: "auto", label: "Auto" },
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

export const SIDEBARS = [
  { value: "labels", label: "Names" },
  { value: "icons", label: "Icons only" },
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
export type Sidebar = (typeof SIDEBARS)[number]["value"];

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
  /** The photo behind the wallpaper styles. */
  wallpaper: Wallpaper;
  /** How much the wallpaper is darkened (light mode: washed out), 0..80 per cent. */
  dim: number;
  /** Wallpaper blur in pixels, 0..24. */
  blur: number;
  /** The uploaded wallpaper's version (cache key) and the hue Auto takes from it; null when none is uploaded here. */
  upload: { v: string; hue: number | null } | null;
  /** Wide screens: the sidebar with names and phase headings, or the slim icon rail. */
  sidebar: Sidebar;
}

/** New installs: Full wallpaper over Darkroom, accent taken from it. */
export const DEFAULT_APPEARANCE: Appearance = {
  style: "full", mode: "dark", palette: "graphite", gradient: "mesh", accent: "auto", surface: "frosted", angle: 150, runVisual: "symbiote",
  wallpaper: "darkroom", dim: 30, blur: 0, upload: null, sidebar: "labels",
};
/** What the app looked like before wallpapers shipped; workspaces from before then keep it (see keepOldLook). */
export const LEGACY_APPEARANCE: Appearance = { ...DEFAULT_APPEARANCE, style: "glass", accent: "coral" };
/** Workspaces created before this keep the old default look the first time this build opens them. */
export const WALLPAPER_LOOKS_SHIPPED = "2026-12-16T00:00:00Z";
const KEY = "pl-appearance";
const EVENT = "pl-appearance";

function oneOf<T extends string>(v: unknown, list: readonly { value?: string; id?: string }[], fallback: T): T {
  return list.some((o) => (o.value ?? o.id) === v) ? (v as T) : fallback;
}

// Earlier builds saved a "wallpaper" tint and glass/solid flags; map them to the new fields.
const OLD_WALLPAPER: Record<string, Palette> = { ash: "graphite", sand: "dune", sage: "forest", tide: "ocean", dusk: "plum", ember: "ember" };
type Saved = Omit<Partial<Appearance>, "wallpaper"> & { wallpaper?: string; glass?: string; solid?: boolean };

function clamp(v: unknown, min: number, max: number, fallback: number): number {
  return typeof v === "number" && Number.isFinite(v) ? Math.min(max, Math.max(min, Math.round(v))) : fallback;
}
function readUpload(v: unknown): Appearance["upload"] {
  if (!v || typeof v !== "object") return null;
  const u = v as { v?: unknown; hue?: unknown };
  if (typeof u.v !== "string" || !/^[\w.:-]{1,40}$/.test(u.v)) return null;
  return { v: u.v, hue: typeof u.hue === "number" && u.hue >= 0 && u.hue < 360 ? Math.round(u.hue) : null };
}

/** True when this browser has saved an appearance (or the very first theme key) before. */
export function hasSavedAppearance(): boolean {
  try { return localStorage.getItem(KEY) !== null || localStorage.getItem("pl-theme") !== null; } catch { return true; }
}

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
        // Saved before wallpapers existed: those keys are missing, so the new defaults fill in,
        // but the style and accent the owner had are kept above.
        wallpaper: WALLPAPER_IDS.includes(a.wallpaper as string) ? (a.wallpaper as Wallpaper) : d.wallpaper,
        dim: clamp(a.dim, 0, 80, d.dim),
        blur: clamp(a.blur, 0, 24, d.blur),
        upload: readUpload(a.upload),
        sidebar: oneOf(a.sidebar, SIDEBARS, d.sidebar),
      };
    }
    const old = localStorage.getItem("pl-theme");
    if (old === "lightbox-light") return { ...LEGACY_APPEARANCE, style: "lightbox", mode: "light" };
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
  // The wallpaper styles are Glass underneath: same colour roles, a photo instead of the gradient.
  return `${a.style === "lightbox" ? "lightbox" : "glass"}-${dark ? "dark" : "light"}`;
}

/** The wallpaper to draw, or null when the style has none (Glass, Lightbox) or it is set to None. */
export function wallpaperOf(a: Appearance): BuiltInWallpaper | "upload" | null {
  if (!WALL_STYLES.includes(a.style) || a.wallpaper === "none") return null;
  if (a.wallpaper === "upload") return a.upload ? "upload" : null;
  return a.wallpaper;
}

/** Where a wallpaper's picture is served from: the full one, or the small one for pickers. */
export function wallpaperUrl(id: BuiltInWallpaper | "upload", upload: Appearance["upload"], thumb = false): string {
  if (id === "upload") return `/api/wallpaper?v=${encodeURIComponent(upload?.v ?? "0")}`;
  return thumb ? `/wallpapers/thumbs/${id}.webp` : `/wallpapers/${id}.webp`;
}

/** The data-* attributes and CSS variables for an appearance. index.html has a copy for the first paint. */
export function appearanceAttrs(a: Appearance, systemDark?: boolean): { data: Record<string, string>; vars: Record<string, string | null> } {
  const wp = wallpaperOf(a);
  // Window, Desk and Duotone use solid panels so the photo never fights the text.
  const solid = a.surface === "solid" || (wp !== null && !GLASS_WALL_STYLES.includes(a.style));
  const data: Record<string, string> = {
    theme: resolveTheme(a, systemDark),
    look: a.style,
    palette: a.palette,
    gradient: a.gradient,
    accent: a.accent,
    glass: a.surface === "clear" ? "clear" : "tinted",
    solid: String(solid),
    wp: wp ?? "",
    sidebar: a.sidebar === "icons" ? "icons" : "",
  };
  const vars: Record<string, string | null> = {
    ...angleVars(a.angle),
    "--wp-img": wp ? `url("${wallpaperUrl(wp, a.upload)}")` : null,
    "--wp-dim": String(a.dim / 100),
    "--wp-blur": `${a.blur}px`,
    "--wp-hue": wp === "upload" && a.upload?.hue != null ? String(a.upload.hue) : null,
  };
  return { data, vars };
}

export function applyAppearance(a: Appearance) {
  const { data, vars } = appearanceAttrs(a);
  const html = document.documentElement;
  for (const [k, v] of Object.entries(data)) {
    if (v) html.dataset[k] = v;
    else delete html.dataset[k];
  }
  for (const [k, v] of Object.entries(vars)) {
    if (v === null) html.style.removeProperty(k);
    else html.style.setProperty(k, v);
  }
}

let current: Appearance | null = null;
function get(): Appearance {
  return (current ??= loadAppearance());
}

/**
 * The change for picking a style. Drawn is made for the drawn wallpapers, so picking it over a photo
 * (or none) switches to Dusk with a light dim, like the mockup; every other style keeps the wallpaper.
 */
export function styleChange(a: Appearance, style: Style): Partial<Appearance> {
  if (style === "drawn" && !DRAWN_WALLPAPERS.includes(a.wallpaper)) return { style, wallpaper: "dusk-hills", dim: 15 };
  return { style };
}

export function setAppearance(patch: Partial<Appearance>) {
  current = { ...get(), ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(current)); } catch { /* private mode */ }
  applyAppearance(current);
  window.dispatchEvent(new Event(EVENT));
}

/**
 * Workspaces from before wallpapers shipped keep the look they had: if this browser never saved
 * an appearance, save the old default once. New installs keep Full wallpaper + Darkroom.
 */
export function keepOldLook(workspaceCreatedAt: string | undefined) {
  if (!workspaceCreatedAt || hasSavedAppearance() || workspaceCreatedAt >= WALLPAPER_LOOKS_SHIPPED) return;
  setAppearance(LEGACY_APPEARANCE);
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
