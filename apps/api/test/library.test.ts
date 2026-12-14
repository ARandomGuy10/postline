import { beforeAll, describe, expect, it } from "vitest";
import { exports } from "cloudflare:workers";
import { NWT, call } from "./helpers";

const json = (b: unknown) => JSON.stringify(b);
const THUMB = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDA==";
type Item = { id: string; name: string; description: string; tags: string[]; folder: string | null; status: string; has_thumb: number; duplicate_of: string | null; file?: string; used_post_id?: string | null };
type Root = { id: string; path: string; scan_status: string; files_found: number; files_left: number; items: number; scan_error: string | null };

const routine = (path: string, init: RequestInit = {}) => call(path, { ...init, actor: "routine" });
const body = async <T>(res: Response) => (await res.json()) as T;
let secret = "";
const asAgent = (path: string, init: RequestInit = {}) => {
  const headers = new Headers(init.headers);
  headers.set("authorization", `Bearer ${secret}`);
  if (init.body) headers.set("content-type", "application/json");
  return exports.default.fetch(new Request(`https://postline.test${path}`, { ...init, headers }));
};

const item = (key: string, extra: Record<string, unknown> = {}) => ({
  key,
  path: `Bali/${key.slice(0, 6)}.mov`,
  kind: "video",
  name: "Sunset over rice terrace, slow pan",
  description: "Golden hour over the <b>terraces</b>, no people, slow pan right.",
  tags: ["#Golden Hour", "rice-terrace", "no-people"],
  folder: "Travel",
  durationS: 14.2,
  bytes: 1000 + key.length,
  thumb: THUMB,
  transcript: "",
  moments: [{ at: 0, end: 2.5, text: "wide shot" }],
  ...extra,
});

let root: Root;

beforeAll(async () => {
  const res = await call("/api/agent-tokens", { method: "POST", body: json({ name: "Library agent" }) });
  secret = (await body<{ secret: string }>(res)).secret;
});

describe("library", () => {
  it("adds a folder for the runner to scan, only from the app", async () => {
    expect((await call("/api/library/roots", { method: "POST", body: json({ path: "Movies" }) })).status).toBe(400);
    expect((await call("/api/library/roots", { method: "POST", body: json({ path: "~/Movies/../.ssh" }) })).status).toBe(400);
    expect((await asAgent("/api/library/roots", { method: "POST", body: json({ path: "~/Movies/Footage" }) })).status).toBe(403);
    const res = await call("/api/library/roots", { method: "POST", body: json({ path: "~/Movies/Footage" }) });
    expect(res.status).toBe(201);
    root = (await body<{ root: Root }>(res)).root;
    expect(root).toMatchObject({ path: "~/Movies/Footage", scan_status: "queued", items: 0 });
    // The same folder again just queues a new scan.
    expect((await call("/api/library/roots", { method: "POST", body: json({ path: "~/Movies/Footage" }) })).status).toBe(200);
  });

  it("hands the runner one scan at a time and takes what it found", async () => {
    const claim = await body<{ root: { id: string; path: string } | null; folders: string[] }>(await routine("/agent/library/scan/claim", { method: "POST" }));
    expect(claim.root).toMatchObject({ id: root.id, path: "~/Movies/Footage" });
    expect((await body<{ root: unknown }>(await routine("/agent/library/scan/claim", { method: "POST" }))).root).toBeNull();
    // The owner can't pose as the runner.
    expect((await call("/agent/library/scan/claim", { method: "POST" })).status).toBe(403);

    const keys = ["a".repeat(32), "b".repeat(32), "c".repeat(32)];
    const put = await routine(`/agent/library/roots/${root.id}/items`, {
      method: "PUT",
      body: json({ items: [item(keys[0]!), item(keys[1]!, { kind: "photo", name: "Desk setup", description: "Laptop and coffee", tags: ["working"], folder: "Working", durationS: undefined, moments: undefined })] }),
    });
    expect(await body(put)).toEqual({ added: 2, updated: 0 });
    const known = await body<{ known: string[] }>(await routine("/agent/library/known", { method: "POST", body: json({ keys }) }));
    expect(known.known.sort()).toEqual([keys[0], keys[1]]);
    expect((await routine(`/agent/library/roots/${root.id}`, { method: "PATCH", body: json({ status: "queued", filesFound: 3, filesLeft: 1 }) })).status).toBe(200);
    expect((await body<{ root: { id: string } | null }>(await routine("/agent/library/scan/claim", { method: "POST" }))).root?.id).toBe(root.id);
    await routine(`/agent/library/roots/${root.id}/items`, { method: "PUT", body: json({ items: [item(keys[2]!, { bytes: 1000 + keys[0]!.length, name: "Same sunset, copied" })] }) });
    await routine(`/agent/library/roots/${root.id}`, { method: "PATCH", body: json({ status: "done", filesFound: 3, filesLeft: 0 }) });

    const ov = await body<{ counts: Record<string, number>; folders: { name: string; n: number }[]; roots: Root[] }>(await call("/api/library/overview"));
    expect(ov.counts).toMatchObject({ total: 3, videos: 2, photos: 1, review: 3 });
    expect(ov.folders[0]).toEqual({ name: "Travel", n: 2 });
    expect(ov.roots[0]).toMatchObject({ scan_status: "done", files_found: 3, files_left: 0, items: 3 });
  });

  it("strips HTML, tidies tags, spots exact duplicates and serves the thumbnail", async () => {
    const list = await body<{ items: Item[]; total: number }>(await call("/api/library?q=sunset"));
    expect(list.total).toBe(2);
    const first = list.items.find((i) => !i.duplicate_of)!;
    const copy = list.items.find((i) => i.duplicate_of)!;
    expect(first.description).toBe("Golden hour over the terraces, no people, slow pan right.");
    expect(first.tags).toEqual(["golden-hour", "rice-terrace", "no-people"]);
    expect(copy.duplicate_of).toBe(first.id);
    expect(first).not.toHaveProperty("thumb");
    const img = await call(`/api/library/${first.id}/thumb`);
    expect(img.headers.get("content-type")).toBe("image/jpeg");
    const detail = await body<{ item: Item & { moments: unknown[] } }>(await call(`/api/library/${copy.id}`));
    expect(detail.item).toMatchObject({ file: `~/Movies/Footage/${item("c".repeat(32)).path}`, duplicate: { id: first.id } });
  });

  it("searches every word across name, description, tags and folder", async () => {
    const q = async (s: string) => (await body<{ total: number }>(await call(`/api/library?${s}`))).total;
    expect(await q("q=golden%20terrace")).toBe(2);
    expect(await q("q=golden%20desk")).toBe(0);
    expect(await q("q=coffee&kind=photo")).toBe(1);
    expect(await q("folder=Working")).toBe(1);
    expect(await q("tag=rice-terrace")).toBe(2);
  });

  it("lets the owner and agents approve, mark never use and edit; runs only see usable items", async () => {
    const { items } = await body<{ items: Item[] }>(await call("/api/library?q=sunset"));
    const [a, b] = items;
    expect((await body<{ item: Item }>(await asAgent(`/api/library/${a!.id}`, { method: "PATCH", body: json({ status: "approved", tags: ["Sunset", "calm"] }) }))).item).toMatchObject({ status: "approved", tags: ["sunset", "calm"] });
    await call(`/api/library/${b!.id}`, { method: "PATCH", body: json({ status: "never" }) });
    expect((await call(`/api/library/${b!.id}`, { method: "PATCH", body: json({ status: "maybe" }) })).status).toBe(400);
    const forRuns = await body<{ items: (Item & { file: string })[]; total: number }>(await routine("/agent/library?q=sunset"));
    expect(forRuns.total).toBe(1);
    expect(forRuns.items[0]).toMatchObject({ id: a!.id, file: expect.stringMatching(/^~\/Movies\/Footage\/Bali\//) });
    expect((await routine(`/agent/library/${b!.id}`)).status).toBe(404);
    expect((await body<{ total: number }>(await call("/api/library?status=never"))).total).toBe(1);
  });

  it("tells runs about the library and marks the clips a draft used", async () => {
    const ctx = await body<{ library: { items: number; folders: unknown[] } | null }>(await routine(`/agent/context?project=${NWT}`));
    expect(ctx.library).toMatchObject({ items: 2 });
    const { items } = await body<{ items: Item[] }>(await routine("/agent/library?status=approved"));
    const res = await routine("/agent/posts", { method: "POST", body: json({ projectId: NWT, stage: "draft", format: "video", hook: "Golden hour", body: "Golden hour in Bali", libraryIds: [items[0]!.id] }) });
    expect(res.status).toBe(201);
    const post = (await body<{ post: { id: string } }>(res)).post;
    expect((await body<{ item: Item }>(await call(`/api/library/${items[0]!.id}`))).item.used_post_id).toBe(post.id);
    expect((await body<{ clips: { id: string }[] }>(await call(`/api/posts/${post.id}`))).clips).toEqual([expect.objectContaining({ id: items[0]!.id })]);
  });

  it("stops offering scans when the Library part is off", async () => {
    await call(`/api/library/roots/${root.id}/scan`, { method: "POST" });
    await call("/api/workspace", { method: "PATCH", body: json({ parts: { library: false } }) });
    expect((await body<{ root: unknown }>(await routine("/agent/library/scan/claim", { method: "POST" }))).root).toBeNull();
    expect((await body<{ library: unknown }>(await routine(`/agent/context?project=${NWT}`))).library).toBeNull();
    await call("/api/workspace", { method: "PATCH", body: json({ parts: { library: true } }) });
  });

  it("says when the runner's computer lacks ffmpeg, with the setup command", async () => {
    const inv = { at: new Date().toISOString(), connectors: [], skills: [], tools: { claude: true, ffmpeg: false, ytdlp: true, whisper: false } };
    expect((await routine("/agent/runner/inventory", { method: "PUT", body: json(inv) })).status).toBe(200);
    const ov = await body<{ runner: { tools: Record<string, boolean>; setup: string } }>(await call("/api/library/overview"));
    expect(ov.runner).toMatchObject({ tools: { ffmpeg: false, claude: true }, setup: "npm run runner:setup" });
  });

  it("removes a folder and its catalogue, owner only", async () => {
    expect((await asAgent(`/api/library/roots/${root.id}`, { method: "DELETE" })).status).toBe(403);
    expect((await call(`/api/library/roots/${root.id}`, { method: "DELETE" })).status).toBe(200);
    expect((await body<{ total: number }>(await call("/api/library"))).total).toBe(0);
  });
});
