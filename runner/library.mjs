// The library: catalogues the owner's own photos and videos for Postline.
// For a folder the owner added in the app, the runner walks it on this
// computer, takes a few stills and a small thumbnail per new file (ffmpeg),
// transcribes speech with a local Whisper when one is installed, and has
// Claude Code on the owner's plan look at the stills and write a name, a
// description, tags and a folder (b-roll group). Postline gets only that text
// and the thumbnail (about 20 KB); the files never leave this computer.
//
// Needs ffmpeg (`brew install ffmpeg`). Whisper is optional
// (`pip install openai-whisper`; POSTLINE_WHISPER=off turns it off).

import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtemp, readdir, readFile, rm, stat } from "node:fs/promises";
import { homedir, platform, tmpdir } from "node:os";
import { extname, join, relative, sep } from "node:path";

const env = process.env;
export const VIDEO_EXT = new Set(["mp4", "mov", "m4v", "webm", "mkv", "avi"]);
export const PHOTO_EXT = new Set(["jpg", "jpeg", "png", "heic", "heif", "webp"]);
/** Files handled per claim, so runs and links get a turn between batches. */
const BATCH = Math.max(1, Number(env.POSTLINE_LIBRARY_BATCH ?? 24));
/** Files Claude looks at in one session. */
const GROUP = 8;
const MAX_FILES = 20_000;
const WHISPER = env.POSTLINE_WHISPER ?? "whisper";
const WHISPER_MODEL = env.POSTLINE_WHISPER_MODEL ?? "base";
const WHISPER_MAX_S = Number(env.POSTLINE_WHISPER_MAX_MINUTES ?? 10) * 60;
const THUMB_MAX_CHARS = 60_000;

/** "video", "photo" or null, by extension. */
export function kindOf(name) {
  const ext = extname(name).slice(1).toLowerCase();
  return VIDEO_EXT.has(ext) ? "video" : PHOTO_EXT.has(ext) ? "photo" : null;
}

/** "~/Movies" -> "/Users/you/Movies". */
export const expandHome = (p) => (p === "~" || p.startsWith("~/") ? join(homedir(), p.slice(1)) : p);

/** The file's id in the catalogue: a hash of its path in the folder, size and modified time. Changes when the file does. */
export function fileKey(rel, size, mtimeMs) {
  return createHash("sha1").update(`${rel}|${size}|${Math.floor(mtimeMs)}`).digest("hex").slice(0, 32);
}

/** Every photo and video under dir: skips hidden folders, Photos and other app libraries, and node_modules. */
export async function walk(dir, max = MAX_FILES) {
  const out = [];
  const queue = [dir];
  while (queue.length && out.length < max) {
    const d = queue.shift();
    const entries = await readdir(d, { withFileTypes: true }).catch(() => []);
    for (const e of entries) {
      if (e.name.startsWith(".")) continue;
      const full = join(d, e.name);
      if (e.isDirectory()) {
        if (e.name === "node_modules" || /\.(photoslibrary|fcpbundle|lrlibrary|app)$/i.test(e.name)) continue;
        queue.push(full);
      } else if (e.isFile() && kindOf(e.name)) {
        const s = await stat(full).catch(() => null);
        if (!s || s.size === 0) continue;
        const rel = relative(dir, full).split(sep).join("/");
        out.push({ full, rel, kind: kindOf(e.name), size: s.size, mtimeMs: s.mtimeMs, born: s.birthtimeMs || s.mtimeMs, key: fileKey(rel, s.size, s.mtimeMs) });
        if (out.length >= max) break;
      }
    }
  }
  return out;
}

const run = (cmd, args, timeout = 120_000) =>
  new Promise((resolve, reject) => {
    execFile(cmd, args, { timeout, maxBuffer: 16 << 20 }, (err, stdout, stderr) => (err ? reject(Object.assign(err, { stderr })) : resolve(stdout)));
  });

export async function hasCommand(cmd, args = ["-version"]) {
  if (!cmd || cmd === "off") return false;
  return run(cmd, args, 20_000).then(
    () => true,
    (e) => e.code !== "ENOENT" && e.code !== 127 && !/not found/i.test(String(e.stderr ?? "")),
  );
}

/** Length, size and when it was taken, from `ffprobe -print_format json -show_format -show_streams`. */
export function parseProbe(json) {
  const p = typeof json === "string" ? JSON.parse(json) : json;
  const video = (p.streams ?? []).find((s) => s.codec_type === "video");
  const audio = (p.streams ?? []).some((s) => s.codec_type === "audio");
  const tags = { ...(p.format?.tags ?? {}), ...(video?.tags ?? {}) };
  const when = tags["com.apple.quicktime.creationdate"] ?? tags.creation_time;
  const d = Number(p.format?.duration);
  const rotated = Math.abs(Number(video?.tags?.rotate ?? video?.side_data_list?.find((x) => x.rotation != null)?.rotation ?? 0)) % 180 === 90;
  const w = Number(video?.width) || undefined;
  const h = Number(video?.height) || undefined;
  const takenAt = when && !Number.isNaN(Date.parse(when)) ? new Date(when).toISOString() : undefined;
  return { durationS: Number.isFinite(d) && d > 0 ? Math.round(d * 100) / 100 : undefined, width: rotated ? h : w, height: rotated ? w : h, takenAt, audio };
}

async function probe(file) {
  try {
    return parseProbe(await run("ffprobe", ["-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", file], 60_000));
  } catch {
    return {};
  }
}

/** One frame as a JPEG with the longest side at most `side`. HEIC falls back to macOS's sips when ffmpeg can't read it. */
async function frame(file, out, side, at = null, q = 4) {
  const scale = `scale='if(gt(iw,ih),min(${side},iw),-2)':'if(gt(iw,ih),-2,min(${side},ih))'`;
  const args = ["-v", "error", "-y", ...(at != null ? ["-ss", String(at)] : []), "-i", file, "-frames:v", "1", "-vf", scale, "-q:v", String(q), out];
  try {
    await run("ffmpeg", args, 60_000);
  } catch (err) {
    if (platform() !== "darwin" || at != null) throw err;
    await run("sips", ["-s", "format", "jpeg", "-Z", String(side), file, "--out", out], 60_000);
  }
  return out;
}

/** Where to take stills in a video: three moments, away from the very start and end. */
export const stillTimes = (d) => (d && d > 2 ? [0.15, 0.5, 0.85].map((f) => Math.round(d * f * 10) / 10) : [0]);

async function thumbnail(file, dir, kind, d) {
  const at = kind === "video" ? (d && d > 2 ? Math.round(d * 0.4 * 10) / 10 : 0) : null;
  for (const [side, q] of [[360, 6], [280, 10], [200, 16]]) {
    const out = await frame(file, join(dir, `thumb-${side}.jpg`), side, at, q).catch(() => null);
    if (!out) return undefined;
    const data = `data:image/jpeg;base64,${(await readFile(out)).toString("base64")}`;
    if (data.length <= THUMB_MAX_CHARS) return data;
  }
  return undefined;
}

/** Whisper's JSON (segments with start, end, text) to a transcript and timed moments. */
export function parseWhisper(json) {
  const p = typeof json === "string" ? JSON.parse(json) : json;
  const moments = (p.segments ?? [])
    .map((s) => ({ at: Math.round(Number(s.start) * 10) / 10, end: Math.round(Number(s.end) * 10) / 10, text: String(s.text ?? "").trim().slice(0, 300) }))
    .filter((m) => m.text && Number.isFinite(m.at))
    .slice(0, 60);
  const transcript = String(p.text ?? moments.map((m) => m.text).join(" ")).trim().slice(0, 12_000);
  return transcript ? { transcript, moments } : {};
}

async function transcribe(file, dir) {
  const wav = join(dir, "audio.wav");
  await run("ffmpeg", ["-v", "error", "-y", "-i", file, "-vn", "-ac", "1", "-ar", "16000", wav], 120_000);
  await run(WHISPER, [wav, "--model", WHISPER_MODEL, "--output_format", "json", "--output_dir", dir, "--fp16", "False", "--verbose", "False"], 15 * 60_000);
  return parseWhisper(await readFile(join(dir, "audio.json"), "utf8"));
}

/** The JSON Claude answered with: {"items":[...]} or a bare list, keyed by file. */
export function parseDescriptions(text) {
  const s = String(text ?? "");
  const pick = (v) => {
    const items = Array.isArray(v) ? v : v?.items;
    return Array.isArray(items) ? items.filter((x) => x && typeof x === "object" && typeof x.key === "string") : null;
  };
  for (let i = 0; i < s.length; i++) {
    if (s[i] !== "{" && s[i] !== "[") continue;
    const close = s[i] === "{" ? "}" : "]";
    for (let end = s.lastIndexOf(close); end > i; end = s.lastIndexOf(close, end - 1)) {
      try {
        const found = pick(JSON.parse(s.slice(i, end + 1)));
        if (found) return found;
      } catch {
        // try a shorter slice
      }
    }
  }
  return [];
}

const str = (v, n) => (typeof v === "string" ? v.replace(/<[^>]*>/g, "").trim().slice(0, n) : "");

/** What the runner sends Postline for one file: the facts it measured plus what Claude wrote. */
export function toItem(f, facts, said) {
  const fallback = f.rel.split("/").pop().replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").slice(0, 120) || "Untitled";
  const tags = Array.isArray(said?.tags) ? [...new Set(said.tags.map((t) => str(t, 40).toLowerCase().replace(/^#/, "").replace(/\s+/g, "-")).filter(Boolean))].slice(0, 12) : [];
  const item = {
    key: f.key,
    path: f.rel.slice(0, 1000),
    kind: f.kind,
    name: str(said?.name, 120) || fallback,
    description: str(said?.description, 600),
    tags,
    bytes: f.size,
    takenAt: facts.takenAt ?? new Date(f.born).toISOString(),
  };
  const folder = str(said?.folder, 60);
  if (folder) item.folder = folder;
  for (const k of ["durationS", "width", "height", "thumb", "transcript"]) if (facts[k] != null && facts[k] !== "") item[k] = facts[k];
  // ffprobe gives a still photo one frame's length; a photo has none.
  if (f.kind === "photo") delete item.durationS;
  if (facts.moments?.length) item.moments = facts.moments;
  return item;
}

/**
 * Scans one folder the app asked for, at most BATCH new files per call.
 * `api(method, path, body)` reaches Postline; `ask(prompt, cwd)` runs Claude
 * Code with only file tools and returns its final answer.
 */
export async function scanRoot(root, folders, { api, ask, log, template }) {
  const report = (body) => api("PATCH", `/agent/library/roots/${root.id}`, body);
  const dir = expandHome(root.path);
  const s = await stat(dir).catch(() => null);
  if (!s?.isDirectory()) return report({ status: "failed", error: `Can't find ${root.path} on this computer` });
  if (!(await hasCommand("ffmpeg")) || !(await hasCommand("ffprobe"))) {
    return report({ status: "failed", error: "ffmpeg isn't installed on this computer. In the Postline folder run npm run runner:setup, then scan again" });
  }
  const files = await walk(dir);
  const known = new Set();
  for (let i = 0; i < files.length; i += 1000) {
    const { known: k } = await api("POST", "/agent/library/known", { keys: files.slice(i, i + 1000).map((f) => f.key) });
    for (const x of k) known.add(x);
  }
  const fresh = files.filter((f) => !known.has(f.key)).sort((a, b) => b.born - a.born);
  const batch = fresh.slice(0, BATCH);
  log(`Library ${root.path}: ${files.length} files, ${fresh.length} new, describing ${batch.length}`);
  const whisper = await hasCommand(WHISPER, ["--help"]);
  for (let g = 0; g < batch.length; g += GROUP) {
    const group = batch.slice(g, g + GROUP);
    const cwd = await mkdtemp(join(tmpdir(), "postline-lib-"));
    try {
      const facts = [];
      for (const [n, f] of group.entries()) {
        const fx = await probe(f.full);
        const stills = [];
        for (const [i, at] of (f.kind === "video" ? stillTimes(fx.durationS) : [null]).entries()) {
          const out = await frame(f.full, join(cwd, `f${n}-${i}.jpg`), 768, at).catch(() => null);
          if (out) stills.push(`f${n}-${i}.jpg`);
        }
        fx.thumb = await thumbnail(f.full, cwd, f.kind, fx.durationS);
        if (whisper && f.kind === "video" && fx.audio && (fx.durationS ?? 0) <= WHISPER_MAX_S) {
          Object.assign(fx, await transcribe(f.full, cwd).catch(() => ({})));
        }
        facts.push({ f, fx, stills });
      }
      const list = facts.map(({ f, fx, stills }) => ({
        key: f.key,
        file: f.rel,
        kind: f.kind,
        seconds: fx.durationS,
        taken: (fx.takenAt ?? new Date(f.born).toISOString()).slice(0, 10),
        stills,
        said: fx.transcript ? fx.transcript.slice(0, 600) : undefined,
      }));
      const prompt = template.replace("{{FOLDERS}}", folders.length ? folders.join(", ") : "(none yet)").replace("{{FILES}}", JSON.stringify(list, null, 1));
      const said = new Map(parseDescriptions(await ask(prompt, cwd)).map((d) => [d.key, d]));
      if (!said.size) throw new Error("Claude didn't describe the files. Is Claude Code installed and signed in?");
      const items = facts.map(({ f, fx }) => toItem(f, fx, said.get(f.key)));
      for (const it of items) if (it.folder && !folders.includes(it.folder)) folders.push(it.folder);
      await api("PUT", `/agent/library/roots/${root.id}/items`, { items });
    } finally {
      await rm(cwd, { recursive: true, force: true });
    }
  }
  const left = fresh.length - batch.length;
  await report({ status: left > 0 ? "queued" : "done", filesFound: files.length, filesLeft: left });
  log(`Library ${root.path}: ${left > 0 ? `${left} files to go` : "up to date"}`);
}
