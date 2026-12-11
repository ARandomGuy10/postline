// All dates show in the workspace's time zone, whatever the browser's zone is.
// SetupGate sets it from the workspace before any screen renders; until then
// (and on the setup screens) the last known zone or the browser's is used.
const KEY = "postline.tz";
const browserTz = () => Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
let tz = (typeof localStorage !== "undefined" && localStorage.getItem(KEY)) || browserTz();
let day = makeDay(tz);
let time = makeTime(tz);

function makeDay(zone: string) {
  return new Intl.DateTimeFormat("en-GB", { weekday: "short", day: "numeric", month: "short", timeZone: zone });
}
function makeTime(zone: string) {
  return new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: zone });
}

/** The time zone dates are shown in. */
export const displayTz = (): string => tz;

/** "Europe/Amsterdam" -> "Amsterdam", for labels like "At, Amsterdam time". */
export const tzCity = (zone = tz): string => zone.split("/").pop()?.replace(/_/g, " ") ?? zone;

/** Switches every date in the app to `zone`. Returns true when it changed. */
export function setDisplayTz(zone: string): boolean {
  if (!zone || zone === tz) return false;
  try {
    day = makeDay(zone);
    time = makeTime(zone);
  } catch {
    return false;
  }
  tz = zone;
  try { localStorage.setItem(KEY, zone); } catch { /* private mode */ }
  return true;
}
/** "Wed 10 Dec" */
export function fmtDay(iso: string | null | undefined): string {
  if (!iso) return "";
  // A bare date (YYYY-MM-DD) is already a day in the display timezone: read it at noon so no zone shifts it.
  const d = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? new Date(`${iso}T12:00:00Z`) : new Date(iso);
  return day.format(d).replace(",", "");
}

/** "Wed 10 Dec, 08:00" */
export function fmtDayTime(iso: string | null | undefined): string {
  if (!iso) return "";
  return `${fmtDay(iso)}, ${fmtTime(iso)}`;
}

export function fmtTime(iso: string): string {
  return time.format(new Date(iso));
}

/** "Now", "4 min ago", "3 h ago", or the day. */
export function fmtAgo(iso: string, now = Date.now()): string {
  const min = Math.round((now - new Date(iso).getTime()) / 60000);
  if (min < 1) return "Now";
  if (min < 60) return `${min} min ago`;
  if (min < 24 * 60) return `${Math.round(min / 60)} h ago`;
  return fmtDay(iso);
}

export function plural(n: number, one: string, many = `${one}s`): string {
  return `${n} ${n === 1 ? one : many}`;
}

const compact = new Intl.NumberFormat("en-US", { notation: "compact", maximumFractionDigits: 1 });

/** "940", "1.2K", "18K": short counts for metrics. */
export function fmtCount(n: number | null | undefined): string {
  if (n === null || n === undefined) return "None";
  return n < 1000 ? String(n) : compact.format(n);
}
