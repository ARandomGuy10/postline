import { useSyncExternalStore } from "react";

/** Same width the CSS uses for the phone layout (Shell.css `max-width: 760px`). */
export const PHONE_QUERY = "(max-width: 760px)";

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(PHONE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/**
 * True on a phone-sized screen. The phone has its own UI for quick work (capture, review,
 * run or pause recipes); screens that differ a lot render a phone component instead of
 * hiding things with CSS. Re-renders when the window crosses the width (a rotated tablet).
 */
export function usePhone(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(PHONE_QUERY).matches, () => false);
}

/**
 * Days in the next `n` (from `today`, a YYYY-MM-DD) that have a posting slot with nothing scheduled
 * or approved for it, across every channel. Phone Home lists them as "Empty days".
 */
export function emptyDays(channels: readonly { days: readonly { date: string; slots: number; scheduled: number; approved: number }[] }[], today: string, n = 7): string[] {
  const end = new Date(`${today}T12:00:00Z`);
  end.setUTCDate(end.getUTCDate() + n);
  const last = end.toISOString().slice(0, 10);
  const open = new Set<string>();
  for (const c of channels) for (const d of c.days) if (d.date >= today && d.date < last && d.slots > d.scheduled + d.approved) open.add(d.date);
  return [...open].sort();
}
