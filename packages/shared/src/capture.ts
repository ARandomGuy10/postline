import { z } from "zod";

// Quick capture: an idea saved in a few seconds from anywhere (the capture
// sheet, the Android share sheet, the iPhone Shortcut, an agent). It lands in
// the notes table, so runs build on it like any note.

export const CAPTURE_KINDS = ["text", "voice", "link", "photo"] as const;
export type CaptureKind = (typeof CAPTURE_KINDS)[number];

export const CAPTURE_SOURCES = ["app", "share", "shortcut", "agent"] as const;
export type CaptureSource = (typeof CAPTURE_SOURCES)[number];

export const ENRICH_STATUSES = ["queued", "working", "done", "failed"] as const;
export type EnrichStatus = (typeof ENRICH_STATUSES)[number];

/** A photo is shrunk in the browser first; the data URL may be at most this long (about 300 KB of JPEG). */
export const CAPTURE_PHOTO_MAX_CHARS = 400_000;
/** Longest side of a captured photo after shrinking, in pixels. */
export const CAPTURE_PHOTO_MAX_SIDE = 1280;
/** A link the runner claimed but never reported back is offered again after this. */
export const ENRICH_RETRY_MINUTES = 30;

/**
 * What the runner found when it read a captured link, on the owner's computer
 * with their own Claude plan. Every field is optional: a page with no video has
 * no length, and views vs the account's usual needs the account's other posts.
 */
export const enrichmentSchema = z.object({
  title: z.string().max(300).optional(),
  author: z.string().max(200).optional(),
  platform: z.string().max(40).optional(),
  summary: z.string().max(1500).optional(),
  transcript: z.string().max(12_000).optional(),
  lengthSeconds: z.number().min(0).max(86_400).optional(),
  views: z.number().int().min(0).optional(),
  usualViews: z.number().int().min(0).optional(),
  hook: z.string().max(300).optional(),
  error: z.string().max(500).optional(),
});
export type Enrichment = z.infer<typeof enrichmentSchema>;

const URL_RE = /https?:\/\/[^\s<>"']+/i;

/** The first http(s) link in shared text (Android often puts the link in text, not url). */
export function firstUrl(text: string | null | undefined): string | null {
  const m = text?.match(URL_RE);
  return m ? m[0].replace(/[),.;!?]+$/, "") : null;
}

/** How a link performed against the account's usual, like "3.2x usual". null when either number is missing. */
export function viewsVsUsual(e: Pick<Enrichment, "views" | "usualViews"> | null | undefined): number | null {
  if (!e?.views || !e.usualViews) return null;
  return Math.round((e.views / e.usualViews) * 10) / 10;
}

/** 95 -> "1:35". */
export function fmtLength(s: number | null | undefined): string | null {
  if (s == null) return null;
  const t = Math.round(s);
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const sec = String(t % 60).padStart(2, "0");
  return h ? `${h}:${String(m).padStart(2, "0")}:${sec}` : `${m}:${sec}`;
}
