import { beforeAll, describe, expect, it } from "vitest";
import { env, exports } from "cloudflare:workers";
import { call } from "./helpers";

type Note = { id: string; project_id: string; body: string; url: string | null; kind: string; source: string; has_photo: number; enrich_status: string | null; enrich_json: string | null };
const json = (b: unknown) => JSON.stringify(b);
const PHOTO = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDA==";

async function capture(body: Record<string, unknown>, init: { headers?: Record<string, string> } = {}) {
  const res = init.headers
    ? await exports.default.fetch(new Request("https://postline.test/api/capture", { method: "POST", headers: { "content-type": "application/json", ...init.headers }, body: json(body) }))
    : await call("/api/capture", { method: "POST", body: json(body) });
  return { status: res.status, body: (await res.json()) as { note: Note; project: { slug: string }; error?: { message: string } } };
}
const claim = async () => ((await (await call("/agent/notes/enrich/claim", { method: "POST", actor: "routine" })).json()) as { note: { id: string; url: string } | null }).note;

let secret = "";
beforeAll(async () => {
  const res = await call("/api/agent-tokens", { method: "POST", body: json({ name: "iPhone" }) });
  secret = ((await res.json()) as { secret: string }).secret;
});

describe("quick capture", () => {
  it("saves text into the notes of the named project, or the first project", async () => {
    const a = await capture({ project: "nwt", text: "Idea: show the <i>empty</i> state", kind: "voice" });
    expect(a.status).toBe(201);
    expect(a.body.note).toMatchObject({ body: "Idea: show the empty state", kind: "voice", source: "app", url: null, enrich_status: null });
    const b = await capture({ text: "No project given" });
    expect(b.status).toBe(201);
    expect(b.body.project.slug).toBeTruthy();
  });

  it("pulls the link out of shared text and queues it for the runner", async () => {
    const r = await capture({ text: "Look at this https://www.instagram.com/reel/abc123/ so good", source: "share" });
    expect(r.body.note).toMatchObject({ url: "https://www.instagram.com/reel/abc123/", body: "Look at this so good", kind: "text", source: "share", enrich_status: "queued" });
    const linkOnly = await capture({ url: "https://example.com/video" });
    expect(linkOnly.body.note).toMatchObject({ kind: "link", body: "", enrich_status: "queued" });
  });

  it("refuses nothing at all, a bad link and a photo that isn't an image", async () => {
    expect((await capture({ text: "  " })).status).toBe(400);
    expect((await capture({ url: "javascript:alert(1)" })).status).toBe(400);
    expect((await capture({ photo: "data:text/html;base64,PGI+" })).status).toBe(400);
  });

  it("keeps a small photo in the database and serves it back", async () => {
    const r = await capture({ photo: PHOTO, text: "Whiteboard from today" });
    expect(r.body.note).toMatchObject({ kind: "photo", has_photo: 1 });
    const img = await call(`/api/notes/${r.body.note.id}/photo`);
    expect(img.status).toBe(200);
    expect(img.headers.get("content-type")).toBe("image/jpeg");
    expect((await img.arrayBuffer()).byteLength).toBeGreaterThan(10);
    const list = (await (await call("/api/notes?project=all&q=Whiteboard")).json()) as { notes: Record<string, unknown>[] };
    expect(list.notes[0]).toMatchObject({ has_photo: 1 });
    expect(list.notes[0]).not.toHaveProperty("photo");
  });

  it("takes an agent token (the iPhone Shortcut) and marks where it came from", async () => {
    const r = await capture({ text: "From the share sheet", source: "shortcut" }, { headers: { authorization: `Bearer ${secret}` } });
    expect(r.status).toBe(201);
    expect(r.body.note.source).toBe("shortcut");
    const other = await capture({ text: "Pretends to be the app", source: "app" }, { headers: { authorization: `Bearer ${secret}` } });
    expect(other.body.note.source).toBe("agent");
    expect((await capture({ text: "x" }, { headers: { authorization: "Bearer plk_wrong" } })).status).toBe(401);
  });
});

describe("link enrichment by the runner", () => {
  it("hands out each link once, takes the report, and runs see it", async () => {
    await env.DB.prepare("UPDATE notes SET enrich_status = NULL").run();
    const r = await capture({ project: "nwt", url: "https://example.com/reel/1", text: "Hook idea" });
    const first = await claim();
    expect(first).toMatchObject({ id: r.body.note.id, url: "https://example.com/reel/1" });
    expect(await claim()).toBeNull();

    const res = await call(`/agent/notes/${first!.id}/enrichment`, {
      method: "PUT",
      actor: "routine",
      body: json({ status: "done", enrichment: { title: "<b>Reel</b> title", lengthSeconds: 42, views: 90_000, usualViews: 30_000, transcript: "x".repeat(5000) } }),
    });
    expect(res.status).toBe(200);
    const row = await env.DB.prepare("SELECT enrich_status, enrich_json FROM notes WHERE id = ?").bind(first!.id).first<{ enrich_status: string; enrich_json: string }>();
    expect(row!.enrich_status).toBe("done");
    expect(JSON.parse(row!.enrich_json)).toMatchObject({ title: "Reel title", views: 90_000 });

    const ctx = (await (await call("/agent/context?project=nwt", { actor: "routine" })).json()) as { notes: { id: string; link?: { title: string; transcript: string } }[] };
    const n = ctx.notes.find((x) => x.id === first!.id)!;
    expect(n.link!.title).toBe("Reel title");
    expect(n.link!.transcript.length).toBeLessThanOrEqual(2001);
  });

  it("offers a link again when a runner took it and went quiet", async () => {
    await env.DB.prepare("UPDATE notes SET enrich_status = NULL").run();
    const r = await capture({ url: "https://example.com/stale" });
    expect((await claim())!.id).toBe(r.body.note.id);
    await env.DB.prepare("UPDATE notes SET enrich_claimed_at = '2020-01-01T00:00:00Z' WHERE id = ?").bind(r.body.note.id).run();
    expect((await claim())!.id).toBe(r.body.note.id);
  });

  it("is the routines' door only: the owner and agents can't report", async () => {
    expect((await call("/agent/notes/enrich/claim", { method: "POST" })).status).toBe(403);
  });
});
