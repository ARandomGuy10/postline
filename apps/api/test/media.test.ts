import { describe, expect, it } from "vitest";
import { env, exports } from "cloudflare:workers";
import { mediaLimits, R2_FREE_TIER } from "@postline/shared";
import { call, WS, seedPost } from "./helpers";
import { parseRange, pruneMedia } from "../src/lib/media";

const PNG = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 1, 2, 3, 4, 5, 6, 7, 8]);

function upload(path: string, bytes: Uint8Array, mime = "image/png", actor: "me" | "routine" = "me") {
  return exports.default.fetch(
    new Request(`https://postline.test${path}`, {
      method: "POST",
      body: bytes,
      headers: { "content-type": mime, "content-length": String(bytes.byteLength), "x-dev-actor": actor },
    }),
  );
}

interface MediaJson { id: string; public_url: string; bytes: number; mime: string }
const usage = async () => (await (await call("/api/media/usage")).json()) as { on: boolean; stopAt: number; storage: { used: number; limit: number }; classA: { used: number }; classB: { used: number }; files: number };

describe("media", () => {
  it("stores a file on a draft, serves it by its address and counts it", async () => {
    const post = await seedPost("draft");
    const before = await usage();
    expect(before.on).toBe(true);
    const res = await upload(`/api/posts/${post}/media?width=1080&height=1350`, PNG);
    expect(res.status).toBe(201);
    const { media } = (await res.json()) as { media: MediaJson };
    expect(media).toMatchObject({ bytes: PNG.byteLength, mime: "image/png" });
    expect(media.public_url).toMatch(/^https:\/\/postline\.test\/media\/\w+\/[0-9a-f]{32}$/);

    const after = await usage();
    expect(after.storage.used - before.storage.used).toBe(PNG.byteLength);
    expect(after.classA.used - before.classA.used).toBe(1);

    // Public by address, no login.
    const file = await exports.default.fetch(new Request(media.public_url));
    expect(file.status).toBe(200);
    expect(file.headers.get("content-type")).toBe("image/png");
    expect(file.headers.get("x-content-type-options")).toBe("nosniff");
    expect(new Uint8Array(await file.arrayBuffer())).toEqual(PNG);
    expect((await usage()).classB.used - after.classB.used).toBe(1);

    // A wrong token is a 404 and costs nothing.
    const wrong = await exports.default.fetch(new Request(media.public_url.replace(/[0-9a-f]{32}$/, "0".repeat(32))));
    expect(wrong.status).toBe(404);

    // The drawer and list show it.
    const list = (await (await call(`/api/posts/${post}/media`)).json()) as { media: MediaJson[] };
    expect(list.media.map((m) => m.id)).toEqual([media.id]);
  });

  it("serves a byte range for video players", async () => {
    const post = await seedPost("draft", { format: "video" });
    const { media } = (await (await upload(`/api/posts/${post}/media`, PNG, "video/mp4")).json()) as { media: MediaJson };
    const part = await exports.default.fetch(new Request(media.public_url, { headers: { range: "bytes=2-5" } }));
    expect(part.status).toBe(206);
    expect(part.headers.get("content-range")).toBe(`bytes 2-5/${PNG.byteLength}`);
    expect(new Uint8Array(await part.arrayBuffer())).toEqual(PNG.slice(2, 6));
    expect(parseRange("bytes=99-", 10)).toBe("bad");
    expect(parseRange("bytes=-4", 10)).toEqual({ offset: 6, length: 4 });
  });

  it("refuses an upload that would pass the storage limit, and gives nothing away", async () => {
    const post = await seedPost("draft");
    const cap = mediaLimits(90).storageBytes;
    await env.DB.prepare("UPDATE media_usage SET stored_bytes = ? WHERE workspace_id = ?").bind(cap - 4, WS).run();
    const res = await upload(`/api/posts/${post}/media`, PNG);
    expect(res.status).toBe(507);
    expect(((await res.json()) as { error: { code: string } }).error.code).toBe("media_limit");
    expect((await usage()).storage.used).toBe(cap - 4);
    await env.DB.prepare("UPDATE media_usage SET stored_bytes = 0 WHERE workspace_id = ?").bind(WS).run();
  });

  it("refuses uploads when this month's writes are used up, and reads too", async () => {
    const post = await seedPost("draft");
    const { media } = (await (await upload(`/api/posts/${post}/media`, PNG)).json()) as { media: MediaJson };
    const caps = mediaLimits(90);
    await env.DB.prepare("UPDATE media_usage SET class_a = ?, class_b = ? WHERE workspace_id = ?").bind(caps.classA, caps.classB, WS).run();
    expect((await upload(`/api/posts/${post}/media`, PNG)).status).toBe(507);
    expect((await exports.default.fetch(new Request(media.public_url))).status).toBe(503);
    await env.DB.prepare("UPDATE media_usage SET class_a = 0, class_b = 0 WHERE workspace_id = ?").bind(WS).run();
  });

  it("resets the call counts when the month changes", async () => {
    await env.DB.prepare("UPDATE media_usage SET month = '2000-01', class_a = 999, class_b = 999 WHERE workspace_id = ?").bind(WS).run();
    const u = await usage();
    expect(u.classA.used).toBe(0);
    expect(u.classB.used).toBe(0);
  });

  it("lets the owner lower the limit, never above the free tier", async () => {
    const res = await call("/api/settings/media", { method: "PUT", body: JSON.stringify({ stopAt: 50 }) });
    expect(res.status).toBe(200);
    expect(((await res.json()) as { storage: { limit: number } }).storage.limit).toBe(R2_FREE_TIER.storageBytes / 2);
    expect((await call("/api/settings/media", { method: "PUT", body: JSON.stringify({ stopAt: 120 }) })).status).toBe(400);
    await call("/api/settings/media", { method: "PUT", body: JSON.stringify({ stopAt: 90 }) });
  });

  it("checks type and size", async () => {
    const post = await seedPost("draft");
    expect((await upload(`/api/posts/${post}/media`, PNG, "image/svg+xml")).status).toBe(415);
    const inline = await call(`/api/posts/${post}/media`, { method: "POST", body: JSON.stringify({ data: btoa(String.fromCharCode(...PNG)), mime: "image/png" }) });
    expect(inline.status).toBe(201);
    expect(((await inline.json()) as { media: MediaJson }).media.bytes).toBe(PNG.byteLength);
    expect((await call(`/api/posts/${post}/media`, { method: "POST", body: JSON.stringify({ url: "http://example.com/a.png" }) })).status).toBe(400);
  });

  it("lets routines add files only to research, draft or scored posts", async () => {
    const draft = await seedPost("draft");
    expect((await upload(`/agent/posts/${draft}/media`, PNG, "image/png", "routine")).status).toBe(201);
    const review = await seedPost("review");
    expect((await upload(`/agent/posts/${review}/media`, PNG, "image/png", "routine")).status).toBe(403);
    const scheduled = await seedPost("scheduled");
    expect((await upload(`/api/posts/${scheduled}/media`, PNG)).status).toBe(409);
  });

  it("deletes a file and gives its bytes back", async () => {
    const post = await seedPost("draft");
    const { media } = (await (await upload(`/api/posts/${post}/media`, PNG)).json()) as { media: MediaJson };
    const before = (await usage()).storage.used;
    expect((await call(`/api/media/${media.id}`, { method: "DELETE" })).status).toBe(200);
    expect(before - (await usage()).storage.used).toBe(PNG.byteLength);
    expect((await exports.default.fetch(new Request(media.public_url))).status).toBe(404);
  });

  it("prunes files on posts posted over 30 days ago", async () => {
    const old = new Date(Date.now() - 40 * 86_400_000).toISOString();
    const post = await seedPost("draft");
    await upload(`/api/posts/${post}/media`, PNG);
    await env.DB.prepare("UPDATE posts SET stage = 'posted', updated_at = ? WHERE id = ?").bind(old, post).run();
    expect(await pruneMedia(env)).toBeGreaterThanOrEqual(1);
    expect((await (await call(`/api/posts/${post}/media`)).json()) as { media: unknown[] }).toEqual({ media: [] });
  });
});
