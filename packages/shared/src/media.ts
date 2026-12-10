// Media storage limits. Postline stores images and video in Cloudflare R2 and
// counts every byte and billable call itself, so it can refuse an upload (or a
// read) before the account leaves R2's free tier. Checked 2026-12-10 against
// https://developers.cloudflare.com/r2/pricing/ (Standard storage, per month).

/** R2's monthly free tier. GB is counted as 10^9 bytes, the smaller reading, so we stop early rather than late. */
export const R2_FREE_TIER = {
  /** 10 GB-month. Keeping stored bytes under this at all times keeps the monthly average under it too. */
  storageBytes: 10 * 1000 ** 3,
  /** Class A: writes and lists (PutObject, ListObjects). Postline only writes. */
  classA: 1_000_000,
  /** Class B: reads (GetObject, HeadObject). Postline only reads when a file is served and not cached. */
  classB: 10_000_000,
} as const;

/** How much of the free tier Postline may use before it refuses, in percent. The owner can lower it. */
export const MEDIA_STOP_AT = [50, 75, 90] as const;
export type MediaStopAt = (typeof MEDIA_STOP_AT)[number];
export const DEFAULT_MEDIA_STOP_AT: MediaStopAt = 90;

/** File types a post can carry. No SVG: it can hold script. */
export const MEDIA_TYPES = {
  "image/png": "image",
  "image/jpeg": "image",
  "image/webp": "image",
  "image/gif": "image",
  "video/mp4": "video",
  "video/quicktime": "video",
  "video/webm": "video",
} as const;
export type MediaMime = keyof typeof MEDIA_TYPES;

/** Largest file per kind. Workers on the free plan accept request bodies up to 100 MB. */
export const MEDIA_MAX_BYTES = { image: 20 * 1000 ** 2, video: 95 * 1000 ** 2 } as const;
/** Largest file sent inline as base64 in JSON (agents over MCP). Bigger files go as a raw upload or a URL. */
export const MEDIA_MAX_INLINE_BYTES = 10 * 1000 ** 2;
/** Files on posted or archived posts are deleted this many days later (deletes are free), to keep storage low. */
export const MEDIA_KEEP_DAYS = 30;

export const mediaKind = (mime: string): "image" | "video" | null => (mime in MEDIA_TYPES ? MEDIA_TYPES[mime as MediaMime] : null);

export interface MediaUsage {
  /** false when the Worker has no R2 bucket bound: uploads are refused. */
  on: boolean;
  /** UTC month the operation counts are for, YYYY-MM. */
  month: string;
  stopAt: MediaStopAt;
  storage: { used: number; limit: number; free: number };
  classA: { used: number; limit: number; free: number };
  classB: { used: number; limit: number; free: number };
  files: number;
}

/** The caps Postline enforces for a stop-at percentage. */
export function mediaLimits(stopAt: number) {
  const f = Math.min(100, Math.max(1, stopAt)) / 100;
  return {
    storageBytes: Math.floor(R2_FREE_TIER.storageBytes * f),
    classA: Math.floor(R2_FREE_TIER.classA * f),
    classB: Math.floor(R2_FREE_TIER.classB * f),
  };
}
