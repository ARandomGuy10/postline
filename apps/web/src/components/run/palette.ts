// The run visuals draw on canvas and WebGL, which can't read CSS variables. This reads the theme's
// colour tokens once (and again when the appearance changes) and turns them into numbers.
export type RGB = [number, number, number];
export interface Pal {
  acc: RGB;
  ok: RGB;
  bad: RGB;
  ink: RGB;
  sub: RGB;
  faint: RGB;
  surface: RGB;
  search: RGB;
  dark: boolean;
  font: string;
}

let probe: CanvasRenderingContext2D | null = null;
/** Any CSS colour (hex, rgb(), named) as 0..255 numbers, via the canvas parser. */
function toRgb(css: string): RGB {
  probe ??= document.createElement("canvas").getContext("2d");
  if (!probe) return [128, 128, 128];
  probe.fillStyle = "black";
  probe.fillStyle = css.trim();
  const v = String(probe.fillStyle);
  if (v.startsWith("#")) return [1, 3, 5].map((i) => parseInt(v.slice(i, i + 2), 16)) as RGB;
  const n = v.match(/[\d.]+/g)?.map(Number) ?? [128, 128, 128];
  return [n[0] ?? 128, n[1] ?? 128, n[2] ?? 128];
}

export function readPalette(el: Element): Pal {
  const s = getComputedStyle(el);
  const get = (name: string) => toRgb(s.getPropertyValue(name) || "gray");
  const surface = get("--surface");
  return {
    acc: get("--accent"),
    ok: get("--positive"),
    bad: get("--negative"),
    ink: get("--text"),
    sub: get("--text-sub"),
    faint: get("--text-faint"),
    surface,
    search: get("--project-2"),
    dark: surface[0] + surface[1] + surface[2] < 384,
    font: s.getPropertyValue("--font-sans").trim() || "system-ui",
  };
}

/** A colour string canvas accepts. Alpha goes through globalAlpha, never into the string. */
export const hex = (c: RGB) => "#" + c.map((v) => Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, "0")).join("");
/** Moves `c` toward `to` by k (0..1). */
export const mix = (c: RGB, to: RGB, k: number): RGB => [c[0] + (to[0] - c[0]) * k, c[1] + (to[1] - c[1]) * k, c[2] + (to[2] - c[2]) * k];
export const WHITE: RGB = [255, 255, 255];
