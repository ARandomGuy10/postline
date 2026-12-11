import type { PostMetrics, RemoteStatus, ScheduleInput, Scheduler, SchedulerChannel } from "./types";
import { schedulerError, toPlatform } from "./errors";

// Postiz public API. Docs: https://docs.postiz.com/public-api/introduction
// Verified 2026-12-07: Authorization header is the bare key (no Bearer);
// GET /integrations; POST /posts { type, date, shortLink, tags, posts:[{ integration:{id}, value:[{content,image}], settings:{__type} }] }
// returns [{ postId, integration }]. 30 requests an hour.
// Open: DELETE /posts/:id and reading one post's state are not in the public
// reference yet (the CLI has posts:delete and posts:list), so status() lists
// posts around the due date. Confirm with a real install.

/** Hosted Postiz serves the API at api.postiz.com/public/v1; self-hosted at <domain>/api/public/v1. */
export function postizBase(url: string): string {
  const u = url.replace(/\/+$/, "");
  if (/\/public\/v1$/.test(u)) return u;
  if (/^https:\/\/api\.postiz\.com$/i.test(u)) return `${u}/public/v1`;
  return `${u}/api/public/v1`;
}

export class PostizScheduler implements Scheduler {
  readonly name = "postiz" as const;
  private readonly base: string;
  constructor(
    url: string,
    private readonly apiKey: string,
    private readonly fetcher: typeof fetch = fetch,
  ) {
    this.base = postizBase(url || "https://api.postiz.com");
  }

  private async call<T>(method: string, path: string, body?: unknown): Promise<T> {
    const res = await this.fetcher(`${this.base}${path}`, {
      method,
      headers: { authorization: this.apiKey, "content-type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
    });
    const data = (await res.json().catch(() => null)) as T & { message?: string };
    if (!res.ok) throw schedulerError("Postiz", res.status, typeof data?.message === "string" ? data.message : undefined);
    return data;
  }

  async channels(): Promise<SchedulerChannel[]> {
    const list = await this.call<{ id: string; name: string; identifier: string; profile?: string; disabled: boolean }[]>("GET", "/integrations");
    return list.map((i) => ({ id: i.id, platform: toPlatform(i.identifier), name: i.profile || i.name, connected: !i.disabled }));
  }

  async schedule(input: ScheduleInput): Promise<{ id: string; dueAt: string | null }> {
    const channel = (await this.channels()).find((c) => c.id === input.channelId);
    // Postiz has no queue mode: without a time, post in an hour.
    const date = input.dueAt ?? new Date(Date.now() + 60 * 60 * 1000).toISOString();
    const created = await this.call<{ postId: string }[]>("POST", "/posts", {
      type: "schedule",
      date,
      shortLink: false,
      tags: [],
      posts: [
        {
          integration: { id: input.channelId },
          value: [{ content: input.text, image: input.mediaUrls.map((path, i) => ({ id: String(i), path })) }],
          settings: { __type: channel?.platform ?? "x" },
        },
      ],
    });
    const id = created[0]?.postId;
    if (!id) throw schedulerError("Postiz", 502, "no post id returned");
    return { id, dueAt: date };
  }

  async status(id: string): Promise<RemoteStatus> {
    const now = Date.now();
    const range = `startDate=${encodeURIComponent(new Date(now - 30 * 864e5).toISOString())}&endDate=${encodeURIComponent(new Date(now + 60 * 864e5).toISOString())}`;
    const { posts } = await this.call<{ posts: { id: string; publishDate?: string; releaseURL?: string | null; state?: string }[] }>("GET", `/posts?${range}`);
    const post = posts.find((p) => p.id === id);
    if (!post) return { state: "missing" };
    if (post.state === "ERROR") return { state: "error", message: "Postiz could not publish this post" };
    if (post.state === "PUBLISHED" || post.releaseURL) return { state: "sent", sentAt: post.publishDate ?? new Date().toISOString(), url: post.releaseURL ?? null };
    return { state: "scheduled", dueAt: post.publishDate ?? null };
  }

  async unschedule(id: string): Promise<void> {
    await this.call("DELETE", `/posts/${encodeURIComponent(id)}`);
  }

  /** Postiz's public API has no per-post analytics we have verified yet. */
  async metrics(_id: string): Promise<PostMetrics | null> {
    return null;
  }
}

