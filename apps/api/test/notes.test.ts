import { describe, expect, it } from "vitest";
import { env } from "cloudflare:workers";
import { call } from "./helpers";

const json = (b: unknown) => JSON.stringify(b);
type Note = { id: string; project_id: string; body: string; url: string | null; used_at: string | null; used_post_id: string | null; archived_at: string | null };

async function addNote(body: string, project = "nwt", url?: string): Promise<Note> {
  const res = await call("/api/notes", { method: "POST", body: json({ project, body, url }) });
  expect(res.status).toBe(201);
  return ((await res.json()) as { note: Note }).note;
}
const list = async (query: string) => (await (await call(`/api/notes${query}`)).json()) as { notes: Note[]; total: number };

describe("notes", () => {
  it("are added with HTML stripped, listed newest first, and searched", async () => {
    await addNote("First <b>win</b>: shipped the export");
    const n = await addNote("Learned that users ignore the empty state", "nwt", "https://example.com/post");
    expect(n.url).toBe("https://example.com/post");
    const all = await list("?project=nwt");
    expect(all.notes[0]!.id).toBe(n.id);
    expect(all.notes.find((x) => x.body.startsWith("First"))!.body).toBe("First win: shipped the export");
    expect((await list("?project=nwt&q=empty%20state")).total).toBe(1);
  });

  it("refuse an empty note and an unknown project", async () => {
    expect((await call("/api/notes", { method: "POST", body: json({ project: "nwt", body: "  " }) })).status).toBe(400);
    expect((await call("/api/notes", { method: "POST", body: json({ project: "nope", body: "x" }) })).status).toBe(404);
  });

  it("go to runs while new, and a draft that uses them marks them used", async () => {
    const n = await addNote("Moved our savings to a 4.5% account and tracked it for a month");
    const ctx = (await (await call("/agent/context?project=nwt", { actor: "routine" })).json()) as { notes: { id: string }[] };
    expect(ctx.notes.map((x) => x.id)).toContain(n.id);

    // A note from another project can't be claimed by this project's post.
    const now = new Date().toISOString();
    await env.DB.prepare("INSERT INTO projects (id, workspace_id, name, slug, rules_json, created_at) VALUES ('01KOTHERNOTES0000000000000', 'default', 'Other', 'other-notes', '{}', ?)").bind(now).run();
    const other = await addNote("Belongs elsewhere", "other-notes");

    const res = await call("/agent/posts", {
      method: "POST",
      actor: "routine",
      body: json({ projectId: "nwt", stage: "draft", format: "text", hook: "A month at 4.5%", body: "What I learned", noteIds: [n.id, other.id] }),
    });
    expect(res.status).toBe(201);
    const { post } = (await res.json()) as { post: { id: string } };

    const used = (await list("?project=nwt&status=used")).notes;
    expect(used.find((x) => x.id === n.id)!.used_post_id).toBe(post.id);
    expect((await list("?project=other-notes&status=new")).notes.map((x) => x.id)).toContain(other.id);

    const ctx2 = (await (await call("/agent/context?project=nwt", { actor: "routine" })).json()) as { notes: { id: string }[] };
    expect(ctx2.notes.map((x) => x.id)).not.toContain(n.id);

    const detail = (await (await call(`/api/posts/${post.id}`)).json()) as { notes: { id: string }[] };
    expect(detail.notes.map((x) => x.id)).toEqual([n.id]);
  });

  it("can be archived, put back as new, and deleted", async () => {
    const n = await addNote("Archive me");
    let res = await call(`/api/notes/${n.id}`, { method: "PATCH", body: json({ archived: true }) });
    expect(((await res.json()) as { note: Note }).note.archived_at).not.toBeNull();
    expect((await list("?project=nwt&status=new")).notes.map((x) => x.id)).not.toContain(n.id);
    res = await call(`/api/notes/${n.id}`, { method: "PATCH", body: json({ archived: false, body: "Edited" }) });
    const back = ((await res.json()) as { note: Note }).note;
    expect(back).toMatchObject({ archived_at: null, body: "Edited", url: null });
    expect((await call(`/api/notes/${n.id}`, { method: "DELETE" })).status).toBe(200);
    expect((await call(`/api/notes/${n.id}`, { method: "DELETE" })).status).toBe(404);
  });

  it("stay in their workspace", async () => {
    const now = new Date().toISOString();
    await env.DB.prepare("INSERT INTO notes (id, workspace_id, project_id, body, created_at) VALUES ('01KFOREIGNNOTE000000000000', 'other', '01KOTHERNOTES0000000000000', 'secret', ?)").bind(now).run().catch(() => undefined);
    expect((await list("?q=secret")).total).toBe(0);
    expect((await call("/api/notes/01KFOREIGNNOTE000000000000", { method: "PATCH", body: json({ archived: true }) })).status).toBe(404);
  });
});
