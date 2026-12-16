import { beforeAll, describe, expect, it } from "vitest";
import { exports } from "cloudflare:workers";
import { call } from "./helpers";

const json = (b: unknown) => JSON.stringify(b);
const PHOTO = "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAgGBgcGBQgHBwcJCQgKDA==";

let secret = "";
beforeAll(async () => {
  const res = await call("/api/agent-tokens", { method: "POST", body: json({ name: "Laptop" }) });
  secret = ((await res.json()) as { secret: string }).secret;
});

describe("own wallpaper", () => {
  it("saves one per workspace, serves the picture and forgets it", async () => {
    expect(((await (await call("/api/wallpaper/info")).json()) as { wallpaper: unknown }).wallpaper).toBeNull();
    const put = await call("/api/wallpaper", { method: "PUT", body: json({ photo: PHOTO, hue: 24 }) });
    expect(put.status).toBe(200);
    const saved = ((await put.json()) as { wallpaper: { v: string; hue: number } }).wallpaper;
    expect(saved.hue).toBe(24);
    const info = ((await (await call("/api/wallpaper/info")).json()) as { wallpaper: { v: string } }).wallpaper;
    expect(info.v).toBe(saved.v);
    const pic = await call(`/api/wallpaper?v=${encodeURIComponent(saved.v)}`);
    expect(pic.status).toBe(200);
    expect(pic.headers.get("content-type")).toBe("image/jpeg");
    expect((await call("/api/wallpaper", { method: "DELETE" })).status).toBe(200);
    expect((await call("/api/wallpaper")).status).toBe(404);
  });

  it("refuses something that isn't a picture, and agents", async () => {
    expect((await call("/api/wallpaper", { method: "PUT", body: json({ photo: "data:text/html;base64,PGI+" }) })).status).toBe(400);
    const agent = await exports.default.fetch(
      new Request("https://postline.test/api/wallpaper", { method: "PUT", headers: { "content-type": "application/json", authorization: `Bearer ${secret}` }, body: json({ photo: PHOTO }) }),
    );
    expect(agent.status).toBe(403);
  });
});
