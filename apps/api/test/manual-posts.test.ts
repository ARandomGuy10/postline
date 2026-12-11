import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { env, exports } from "cloudflare:workers";
import { linkMedia } from "../src/lib/media";
import { NWT, WS, call } from "./helpers";

const ACCOUNT = "01KBNWTX000000000000000000";
const json = (b: unknown) => JSON.stringify(b);
type Out = { post: { id: string; stage: string; hook: string; version: number; checks_json: string | null; research_json: string | null }; media: { public_url: string; r2_key: string; bytes: number }[]; checks: { rules: { passed: boolean; failures: string[] }; slop: { match: string }[] }; mediaErrors?: { url: string; error: string }[] };
const create = (b: Record<string, unknown>) => call("/api/posts", { method: "POST", body: json({ projectId: "nwt", accountId: ACCOUNT, format: "text", body: "Tracked my net worth for a year.", ...b }) });

let secret = "";
const asAgent = (path: string, body: unknown) =>
  exports.default.fetch(new Request(`https://postline.test${path}`, { method: "POST", body: json(body), headers: { authorization: `Bearer ${secret}`, "content-type": "application/json" } }));

beforeAll(async () => {
  secret = ((await (await call("/api/agent-tokens", { method: "POST", body: json({ name: "Writer" }) })).json()) as { secret: string }).secret;
});
afterEach(() => vi.restoreAllMocks());

/** Answers like a file host: PNG for .png, HTML for anything else. */
const fakeHost = () =>
  vi.spyOn(globalThis, "fetch").mockImplementation(async (input) => {
    const url = String(input instanceof Request ? input.url : input);
    const png = url.endsWith(".png");
    return new Response(png ? new Uint8Array([137, 80, 78, 71]) : "<html></html>", { headers: { "content-type": png ? "image/png" : "text/html", "content-length": png ? "4" : "13" } });
  });

describe("POST /api/posts (a post written by hand)", () => {
  it("creates a draft with the free checks stored and the first line as hook", async () => {
    const res = await create({ body: "This is a game-changer.\nMore below #a #b", notes: "From my week", sources: [{ title: "Source", url: "https://example.com/a" }] });
    expect(res.status).toBe(201);
    const out = (await res.json()) as Out;
    expect(out.post).toMatchObject({ stage: "draft", hook: "This is a game-changer." });
    expect(out.checks.rules).toEqual({ passed: false, failures: ["2 hashtags, this project allows 1"] });
    expect(out.checks.slop.map((f) => f.match)).toEqual(["game-changer"]);
    expect(JSON.parse(out.post.checks_json!)).toEqual(out.checks);
    expect(JSON.parse(out.post.research_json!)).toEqual({ notes: "From my week", sources: [{ title: "Source", url: "https://example.com/a" }] });
    const ev = await env.DB.prepare("SELECT from_stage, to_stage, actor, via FROM post_events WHERE post_id = ?").bind(out.post.id).first();
    expect(ev).toEqual({ from_stage: null, to_stage: "draft", actor: "me", via: null });
  });

  it("can go straight to review, but never further", async () => {
    expect(((await (await create({ stage: "review" })).json()) as Out).post.stage).toBe("review");
    for (const stage of ["approved", "scheduled", "posted", "scored", "research"]) expect((await create({ stage })).status).toBe(400);
  });

  it("strips HTML and refuses a body over the account's platform limit", async () => {
    const out = (await (await create({ body: "<b>Bold</b> claim" })).json()) as Out;
    expect(out.post.hook).toBe("Bold claim");
    const long = await create({ body: "a".repeat(281) });
    expect(long.status).toBe(400);
    expect(((await long.json()) as { error: { code: string } }).error.code).toBe("too_long");
  });

  it("refuses an account from another project and an unknown format", async () => {
    expect((await create({ accountId: "nope" })).status).toBe(400);
    expect((await create({ format: "story" })).status).toBe(400);
  });

  it("lets an agent create for review, records the agent, and still can't approve", async () => {
    const res = await asAgent("/api/posts", { projectId: NWT, accountId: ACCOUNT, format: "text", body: "From the agent", stage: "review" });
    expect(res.status).toBe(201);
    const { post } = (await res.json()) as Out;
    const ev = await env.DB.prepare("SELECT actor, via FROM post_events WHERE post_id = ?").bind(post.id).first();
    expect(ev).toEqual({ actor: "me", via: "agent:Writer" });
    const approve = await asAgent(`/api/posts/${post.id}/transition`, { to: "approved", version: post.version });
    expect(approve.status).toBe(403);
  });

  it("attaches media from public urls and reports the ones that fail", async () => {
    fakeHost();
    const res = await create({ format: "image", mediaUrls: ["https://cdn.example.com/a.png", "https://cdn.example.com/page"] });
    expect(res.status).toBe(201);
    const out = (await res.json()) as Out;
    expect(out.media).toHaveLength(1);
    expect(out.mediaErrors).toEqual([{ url: "https://cdn.example.com/page", error: expect.stringContaining("not an image or video") }]);
  });

  it("re-runs the checks when the text is edited", async () => {
    const { post } = (await (await create({ body: "Clean post" })).json()) as Out;
    const res = await call(`/api/posts/${post.id}`, { method: "PATCH", body: json({ version: post.version, body: "Now with https://x.test" }) });
    const edited = ((await res.json()) as Out).post;
    expect(JSON.parse(edited.checks_json!).rules.failures).toEqual(["Has a link in the post, and this project puts links in the first reply"]);
  });
});

describe("media by link (storage off)", () => {
  it("links the file at its own address, using no storage", async () => {
    fakeHost();
    const { post } = (await (await create({ format: "image" })).json()) as Out;
    const m = await linkMedia(env.DB, WS, post.id, "https://cdn.example.com/b.png", "me");
    expect(m).toMatchObject({ public_url: "https://cdn.example.com/b.png", r2_key: "", bytes: 0, mime: "image/png" });
    await expect(linkMedia(env.DB, WS, post.id, "http://cdn.example.com/b.png", "me")).rejects.toThrow("https://");
    await expect(linkMedia(env.DB, WS, post.id, "https://cdn.example.com/page", "me")).rejects.toThrow("not an image or video");
  });
});

describe("posts that can't send say so", () => {
  it("flags an image post with no file on the post and, once approved, on Today", async () => {
    const { post } = (await (await create({ format: "image", stage: "review" })).json()) as Out;
    const detail = (await (await call(`/api/posts/${post.id}`)).json()) as { needsMedia: boolean };
    expect(detail.needsMedia).toBe(true);
    const list = (await (await call("/api/posts?stage=review&pageSize=50")).json()) as { posts: { id: string; media_count: number }[] };
    expect(list.posts.find((p) => p.id === post.id)?.media_count).toBe(0);

    const today = async () => ((await (await call("/api/today?project=nwt")).json()) as { needs: { kind: string; title: string }[] }).needs.filter((n) => n.kind === "needs_media");
    expect(await today()).toEqual([]);
    await call(`/api/posts/${post.id}/transition`, { method: "POST", body: json({ to: "approved", version: post.version }) });
    expect(await today()).toEqual([expect.objectContaining({ title: "1 approved post needs media: won't be sent" })]);

    fakeHost();
    await linkMedia(env.DB, WS, post.id, "https://cdn.example.com/c.png", "me");
    expect(await today()).toEqual([]);
    expect(((await (await call(`/api/posts/${post.id}`)).json()) as { needsMedia: boolean }).needsMedia).toBe(false);
  });

  it("never flags a text post", async () => {
    const { post } = (await (await create({})).json()) as Out;
    expect(((await (await call(`/api/posts/${post.id}`)).json()) as { needsMedia: boolean }).needsMedia).toBe(false);
  });
});
