import { DEFAULT_MEDIA_STOP_AT, MEDIA_KEEP_DAYS, MEDIA_MAX_BYTES, MEDIA_MAX_INLINE_BYTES, MEDIA_STOP_AT, mediaKind, mediaLimits, R2_FREE_TIER, type MediaStopAt, type MediaUsage } from "@postline/shared";
import type { Env } from "../env";
import { deleteMediaRow, getMedia, insertMedia, mediaByToken, mediaIds, readUsage, releaseBytes, reserveRead, reserveWrite, staleMedia, countPostMedia, type MediaRow } from "../db/media";
import { getSetting } from "../db/settings";
import { K } from "./config";
import { ApiError, notFound } from "./errors";
import { mediaStoreFor, type MediaStore } from "./media-store";

// Attaching images and video to posts, serving them, and the free-tier guard.
// Routes call these; they hold no SQL (db/media.ts) and no R2 calls (media-store.ts).

/** Most files on one post (a carousel has up to 10 on most platforms). */
export const MAX_FILES_PER_POST = 10;

export async function stopAtFor(db: D1Database, ws: string): Promise<MediaStopAt> {
  const n = Number(await getSetting(db, ws, K.mediaStopAt));
  return (MEDIA_STOP_AT as readonly number[]).includes(n) ? (n as MediaStopAt) : DEFAULT_MEDIA_STOP_AT;
}

export async function mediaUsage(env: Env, ws: string): Promise<MediaUsage> {
  const [u, stopAt] = await Promise.all([readUsage(env.DB, ws), stopAtFor(env.DB, ws)]);
  const caps = mediaLimits(stopAt);
  return {
    on: !!env.MEDIA,
    month: u.month,
    stopAt,
    storage: { used: u.stored_bytes, limit: caps.storageBytes, free: R2_FREE_TIER.storageBytes },
    classA: { used: u.class_a, limit: caps.classA, free: R2_FREE_TIER.classA },
    classB: { used: u.class_b, limit: caps.classB, free: R2_FREE_TIER.classB },
    files: u.files,
  };
}

function store(env: Env): MediaStore {
  const s = mediaStoreFor(env);
  if (!s) throw new ApiError(503, "media_off", "Media storage is off. Turn on R2 and bind a bucket as MEDIA (docs/SETUP.md, media storage)");
  return s;
}

/** A file to store: a stream of known size, or bytes already in memory. */
export interface Upload { body: ReadableStream | ArrayBuffer; size: number; mime: string; width?: number; height?: number; durationS?: number }

const MB = (n: number) => `${Math.round(n / 1e6)} MB`;

export function checkFile(mime: string, size: number): void {
  const kind = mediaKind(mime);
  if (!kind) throw new ApiError(415, "unsupported_media", "Only PNG, JPEG, WebP, GIF, MP4, MOV or WebM files");
  if (!Number.isFinite(size) || size <= 0) throw new ApiError(411, "length_required", "Send the file's size (Content-Length)");
  if (size > MEDIA_MAX_BYTES[kind]) throw new ApiError(413, "too_large", `${kind === "image" ? "Images" : "Videos"} can be up to ${MB(MEDIA_MAX_BYTES[kind])}`);
}

/** Stores a file on a post if it fits under the caps. The caller has already checked who may touch the post. */
export async function attachMedia(env: Env, ws: string, postId: string, up: Upload, addedBy: string, origin: string): Promise<MediaRow> {
  const s = store(env);
  checkFile(up.mime, up.size);
  if ((await countPostMedia(env.DB, ws, postId)) >= MAX_FILES_PER_POST) {
    throw new ApiError(409, "too_many_files", `A post can have up to ${MAX_FILES_PER_POST} files`);
  }
  const caps = mediaLimits(await stopAtFor(env.DB, ws));
  if (!(await reserveWrite(env.DB, ws, up.size, caps))) {
    const u = await readUsage(env.DB, ws);
    const why = u.class_a + 1 > caps.classA ? "this month's uploads" : "storage";
    throw new ApiError(507, "media_limit", `Media ${why} would pass the free-tier limit you set. Delete old files or raise the limit in Settings > Media`);
  }
  const ids = mediaIds(ws);
  try {
    await s.put(ids.key, up.body, up.size, up.mime);
  } catch (err) {
    await releaseBytes(env.DB, ws, up.size);
    throw new ApiError(502, "upload_failed", `The file wasn't stored: ${err instanceof Error ? err.message : "storage error"}`);
  }
  const url = `${origin}/media/${ids.id}/${ids.token}`;
  return insertMedia(env.DB, ids, { workspaceId: ws, postId, mime: up.mime, bytes: up.size, width: up.width, height: up.height, durationS: up.durationS, addedBy }, url);
}

/** Fetches a public https URL (an image tool's output, say) as an upload. */
export async function uploadFromUrl(url: string): Promise<Upload> {
  const u = new URL(url);
  if (u.protocol !== "https:") throw new ApiError(400, "invalid_input", "The file URL must start with https://");
  const res = await fetch(u.toString(), { redirect: "follow" });
  if (!res.ok || !res.body) throw new ApiError(502, "fetch_failed", `Couldn't download the file (HTTP ${res.status})`);
  const mime = (res.headers.get("content-type") ?? "").split(";")[0]!.trim().toLowerCase();
  const kind = mediaKind(mime);
  if (!kind) throw new ApiError(415, "unsupported_media", `That URL serves ${mime || "an unknown type"}, not an image or video`);
  const len = Number(res.headers.get("content-length"));
  if (len > 0) return { body: res.body, size: len, mime };
  // No length given: read it in, stopping at the size cap.
  const buf = await readCapped(res.body, MEDIA_MAX_BYTES[kind]);
  return { body: buf, size: buf.byteLength, mime };
}

async function readCapped(stream: ReadableStream<Uint8Array>, cap: number): Promise<ArrayBuffer> {
  const reader = stream.getReader();
  const parts: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > cap) {
      await reader.cancel();
      throw new ApiError(413, "too_large", `The file is over ${MB(cap)}`);
    }
    parts.push(value);
  }
  const out = new Uint8Array(total);
  let at = 0;
  for (const p of parts) { out.set(p, at); at += p.byteLength; }
  return out.buffer;
}

export function uploadFromBase64(data: string, mime: string): Upload {
  const clean = data.replace(/^data:[^,]*,/, "").replace(/\s/g, "");
  if (clean.length > Math.ceil((MEDIA_MAX_INLINE_BYTES * 4) / 3) + 4) throw new ApiError(413, "too_large", `Inline files can be up to ${MB(MEDIA_MAX_INLINE_BYTES)}; upload bigger ones raw or by URL`);
  let bin: string;
  try { bin = atob(clean); } catch { throw new ApiError(400, "invalid_input", "data is not valid base64"); }
  const bytes = Uint8Array.from(bin, (ch) => ch.charCodeAt(0));
  return { body: bytes.buffer, size: bytes.byteLength, mime };
}

export async function removeMedia(env: Env, m: MediaRow): Promise<void> {
  if (env.MEDIA && m.r2_key) await mediaStoreFor(env)!.delete(m.r2_key); // free in R2; a linked file has no key
  await deleteMediaRow(env.DB, m);
}

export async function removeMediaById(env: Env, ws: string, id: string): Promise<MediaRow> {
  const m = await getMedia(env.DB, ws, id);
  if (!m) throw notFound("File");
  await removeMedia(env, m);
  return m;
}

/**
 * Serves /media/<id>/<token>. Public on purpose (the scheduler downloads it with
 * no login), so the token is the lock. Cached at the edge and in the browser for
 * a year, since a file never changes; only a cache miss reads R2 and counts.
 */
export async function serveMedia(env: Env, req: Request, id: string, token: string, ctx?: Pick<ExecutionContext, "waitUntil">): Promise<Response> {
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const hit = await cache?.match(req).catch(() => undefined);
  if (hit) return hit;
  const m = await mediaByToken(env.DB, id, token);
  const s = mediaStoreFor(env);
  if (!m || !m.workspace_id || !m.r2_key || !s) return new Response("Not found", { status: 404 });
  const caps = mediaLimits(await stopAtFor(env.DB, m.workspace_id));
  if (!(await reserveRead(env.DB, m.workspace_id, caps.classB))) {
    return new Response("Media reads paused: this month's free-tier limit is reached", { status: 503, headers: { "retry-after": "86400" } });
  }
  const range = parseRange(req.headers.get("range"), m.bytes);
  if (range === "bad") return new Response("Range not satisfiable", { status: 416, headers: { "content-range": `bytes */${m.bytes}` } });
  const file = await s.get(m.r2_key, range ?? undefined);
  if (!file) return new Response("Not found", { status: 404 });
  const part = file.range;
  const res = new Response(file.body, {
    status: part ? 206 : 200,
    headers: {
      "content-type": m.mime,
      "content-length": String(part ? part.length : file.size),
      "accept-ranges": "bytes",
      ...(part ? { "content-range": `bytes ${part.offset}-${part.offset + part.length - 1}/${file.size}` } : {}),
      "cache-control": "public, max-age=31536000, immutable",
      "x-content-type-options": "nosniff",
      "content-security-policy": "default-src 'none'; sandbox",
      "content-disposition": "inline",
    },
  });
  if (cache && ctx && !part) ctx.waitUntil(cache.put(req, res.clone()).catch(() => undefined));
  return res;
}

/** "bytes=a-b" or "bytes=a-" or "bytes=-n" (one range only); null for no range, "bad" when it can't be served. */
export function parseRange(header: string | null, size: number): { offset: number; length: number } | null | "bad" {
  if (!header) return null;
  const m = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  if (!m || (!m[1] && !m[2])) return null; // several ranges or junk: send the whole file
  let start: number, end: number;
  if (!m[1]) { start = Math.max(0, size - Number(m[2])); end = size - 1; }
  else { start = Number(m[1]); end = m[2] ? Math.min(Number(m[2]), size - 1) : size - 1; }
  if (start >= size || end < start) return "bad";
  return { offset: start, length: end - start + 1 };
}

/** Hourly: deletes files on posts posted or archived over MEDIA_KEEP_DAYS ago. The scheduler keeps its own copy. */
export async function pruneMedia(env: Env, now = new Date()): Promise<number> {
  if (!env.MEDIA) return 0;
  const stale = await staleMedia(env.DB, MEDIA_KEEP_DAYS, now);
  for (const m of stale) await removeMedia(env, m);
  return stale.length;
}

/** What an upload request carries: the file itself, or a public address to fetch it from. */
export type UploadRequest = Upload | { url: string; width?: number; height?: number; durationS?: number };

/**
 * Adds a file to a post from an upload request: raw bytes, base64, or a public
 * https url. A url goes through addMediaFromUrl, so it works with storage off.
 */
export async function addMediaFromRequest(env: Env, ws: string, postId: string, req: Request, addedBy: string, origin: string): Promise<MediaRow> {
  const up = await readUpload(req);
  if ("url" in up) return addMediaFromUrl(env, ws, postId, up.url, addedBy, origin, up);
  return attachMedia(env, ws, postId, up, addedBy, origin);
}

/**
 * Adds a file from a public https url. With media storage on, Postline keeps its
 * own copy (under the free-tier guard). With it off, the post links to the url
 * itself, so the scheduler fetches it from there: it must stay up until posted.
 */
export async function addMediaFromUrl(env: Env, ws: string, postId: string, url: string, addedBy: string, origin: string, dims: { width?: number; height?: number; durationS?: number } = {}): Promise<MediaRow> {
  if (mediaStoreFor(env)) {
    let up: Upload;
    try { up = await uploadFromUrl(url); } catch (e) { if (e instanceof ApiError) throw e; throw new ApiError(400, "invalid_input", "url is not a valid https URL"); }
    return attachMedia(env, ws, postId, { ...up, ...dims }, addedBy, origin);
  }
  return linkMedia(env.DB, ws, postId, url, addedBy, dims);
}

/** Records a file that stays at its own public address (no copy, no storage used). Checks it serves an image or video first. */
export async function linkMedia(db: D1Database, ws: string, postId: string, url: string, addedBy: string, dims: { width?: number; height?: number; durationS?: number } = {}): Promise<MediaRow> {
  let u: URL;
  try { u = new URL(url); } catch { throw new ApiError(400, "invalid_input", "url is not a valid https URL"); }
  if (u.protocol !== "https:") throw new ApiError(400, "invalid_input", "The file URL must start with https://");
  if ((await countPostMedia(db, ws, postId)) >= MAX_FILES_PER_POST) {
    throw new ApiError(409, "too_many_files", `A post can have up to ${MAX_FILES_PER_POST} files`);
  }
  const mime = await probeMime(u.toString());
  if (!mediaKind(mime)) throw new ApiError(415, "unsupported_media", `That URL serves ${mime || "an unknown type"}, not an image or video`);
  // No R2 key and no bytes: nothing to delete later and nothing counted against the free tier.
  return insertMedia(db, { ...mediaIds(ws), key: "" }, { workspaceId: ws, postId, mime, bytes: 0, ...dims, addedBy }, u.toString());
}

/** The content type a url serves, asking with HEAD and falling back to GET (some hosts refuse HEAD) without reading the body. */
async function probeMime(url: string): Promise<string> {
  const type = (res: Response) => (res.headers.get("content-type") ?? "").split(";")[0]!.trim().toLowerCase();
  let res = await fetch(url, { method: "HEAD", redirect: "follow" }).catch(() => null);
  if (!res?.ok) {
    res = await fetch(url, { redirect: "follow" }).catch(() => null);
    await res?.body?.cancel().catch(() => undefined);
  }
  if (!res?.ok) throw new ApiError(502, "fetch_failed", `Couldn't reach the file (HTTP ${res?.status ?? "error"})`);
  return type(res);
}

/** Reads an upload request: raw bytes (Content-Type + Content-Length), or JSON { url } / { data, mime }. */
export async function readUpload(req: Request): Promise<UploadRequest> {
  const type = (req.headers.get("content-type") ?? "").split(";")[0]!.trim().toLowerCase();
  const q = new URL(req.url).searchParams;
  const num = (v: unknown) => {
    const n = Number(v);
    return v !== undefined && v !== null && v !== "" && Number.isFinite(n) && n > 0 && n < 100_000 ? n : undefined;
  };
  if (type === "application/json") {
    const body = (await req.json().catch(() => null)) as Record<string, unknown> | null;
    if (!body || typeof body !== "object") throw new ApiError(400, "invalid_input", "Send JSON with url, or data and mime");
    const dims = { width: num(body.width), height: num(body.height), durationS: num(body.durationS) };
    if (typeof body.url === "string" && body.url) return { url: body.url, ...dims };
    if (typeof body.data === "string" && typeof body.mime === "string") return { ...uploadFromBase64(body.data, body.mime.toLowerCase()), ...dims };
    throw new ApiError(400, "invalid_input", "Send url, or data (base64) and mime");
  }
  if (!req.body) throw new ApiError(400, "invalid_input", "No file in the request");
  return {
    body: req.body,
    size: Number(req.headers.get("content-length")),
    mime: type,
    width: num(q.get("width")),
    height: num(q.get("height")),
    durationS: num(q.get("durationS")),
  };
}
