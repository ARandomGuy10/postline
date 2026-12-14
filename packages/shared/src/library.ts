import { z } from "zod";

// The library (redesign phase 3): a catalogue of the owner's own photos and
// videos. The runner on their computer scans a folder they picked, takes a few
// stills per file (ffmpeg), transcribes speech when a local Whisper is there,
// and Claude on their own plan writes a name, a description, tags and a folder.
// Postline keeps only that text and a small thumbnail; the files never leave
// the computer, so years of footage cost nothing. Recipe steps and agents
// search it like the notes. Later phases cut reels from it, which is why the
// length, the transcript and timed moments are kept.

export const LIBRARY_KINDS = ["video", "photo"] as const;
export type LibraryKind = (typeof LIBRARY_KINDS)[number];

/** review: the runner added it and the owner hasn't looked yet; never: recipes must not use it. */
export const LIBRARY_STATUSES = ["review", "approved", "never"] as const;
export type LibraryStatus = (typeof LIBRARY_STATUSES)[number];
export const LIBRARY_STATUS_LABEL: Record<LibraryStatus, string> = { review: "To look at", approved: "Approved", never: "Never use" };

export const SCAN_STATUSES = ["queued", "working", "done", "failed"] as const;
export type ScanStatus = (typeof SCAN_STATUSES)[number];

/** Files the runner treats as library items, by extension. */
export const LIBRARY_VIDEO_EXT = ["mp4", "mov", "m4v", "webm", "mkv", "avi"] as const;
export const LIBRARY_PHOTO_EXT = ["jpg", "jpeg", "png", "heic", "heif", "webp"] as const;

/** A thumbnail is a small JPEG data URL (about 40 KB at most), kept in D1. */
export const LIBRARY_THUMB_MAX_CHARS = 60_000;
/** A scan the runner claimed but never reported back on is offered again after this. */
export const SCAN_RETRY_MINUTES = 30;
export const LIBRARY_TAGS_MAX = 12;
export const LIBRARY_ROOTS_MAX = 10;

/** A folder on the owner's computer: absolute, or under the home folder (~). */
export const libraryRootPathSchema = z
  .string()
  .trim()
  .min(2, "Type the folder's path, like ~/Movies/Footage")
  .max(500)
  .regex(/^(~|\/|[A-Za-z]:[\\/])/, "Use a full path, like ~/Movies/Footage or /Volumes/Drive/Clips")
  .refine((p) => !/(^|[\\/])\.\.([\\/]|$)/.test(p), "Use the folder's own path, without ..")
  .refine((p) => ![...p].some((ch) => ch.charCodeAt(0) < 32), "That path has characters a folder name can't have");

const tag = z.string().trim().toLowerCase().min(1).max(40).transform((t) => t.replace(/^#/, "").replace(/\s+/g, "-"));
export const libraryTagsSchema = z.array(tag).max(LIBRARY_TAGS_MAX).transform((ts) => [...new Set(ts.filter(Boolean))]);

/** A moment in a video, in seconds: a spoken line or a scene, so a later phase can cut it. */
export const libraryMomentSchema = z.object({
  at: z.number().min(0).max(86_400),
  end: z.number().min(0).max(86_400).optional(),
  text: z.string().max(300),
});
export type LibraryMoment = z.infer<typeof libraryMomentSchema>;

/** One file as the runner reports it. Strings are stripped of HTML on the way in. */
export const libraryItemInputSchema = z.object({
  /** The runner's id for the file: a hash of its path, size and modified time. */
  key: z.string().regex(/^[a-f0-9]{16,64}$/, "key must be a hex hash"),
  /** Path inside the scanned folder, with forward slashes. */
  path: z.string().min(1).max(1000),
  kind: z.enum(LIBRARY_KINDS),
  name: z.string().trim().min(1).max(120),
  description: z.string().max(600).default(""),
  tags: libraryTagsSchema.default([]),
  folder: z.string().trim().max(60).optional(),
  takenAt: z.iso.datetime({ offset: true }).optional(),
  durationS: z.number().min(0).max(86_400).optional(),
  width: z.number().int().min(1).max(20_000).optional(),
  height: z.number().int().min(1).max(20_000).optional(),
  bytes: z.number().int().min(0).optional(),
  transcript: z.string().max(12_000).optional(),
  moments: z.array(libraryMomentSchema).max(60).optional(),
  thumb: z
    .string()
    .max(LIBRARY_THUMB_MAX_CHARS, "Thumbnail too big")
    .regex(/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/, "A thumbnail must be a JPEG data URL")
    .optional(),
});
export type LibraryItemInput = z.infer<typeof libraryItemInputSchema>;

/** What the owner (or an agent) may change on an item. */
export const libraryItemPatchSchema = z
  .object({
    status: z.enum(LIBRARY_STATUSES).optional(),
    name: z.string().trim().min(1).max(120).optional(),
    description: z.string().max(600).optional(),
    tags: libraryTagsSchema.optional(),
    folder: z.string().trim().max(60).nullable().optional(),
  })
  .strict();

/** Search words: lower-cased, split on spaces and commas, short and repeated ones dropped. */
export function searchWords(q: string | null | undefined, max = 8): string[] {
  const words = String(q ?? "")
    .toLowerCase()
    .split(/[\s,;]+/)
    .map((w) => w.replace(/^#/, "").trim())
    .filter((w) => w.length >= 2);
  return [...new Set(words)].slice(0, max);
}

/** "~/Movies/Footage" + "Bali/a.mov" -> "~/Movies/Footage/Bali/a.mov". */
export function libraryFilePath(root: string, rel: string): string {
  return `${root.replace(/[\\/]+$/, "")}/${rel.replace(/^[\\/]+/, "")}`;
}
