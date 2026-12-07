import type { RemoteStatus, ScheduleInput, Scheduler, SchedulerChannel } from "./types";
import { schedulerError, toPlatform } from "./errors";

// Buffer's public GraphQL API. Docs: https://developers.buffer.com/reference.md
// Verified 2026-12-07: account.organizations, channels(input: { organizationId }),
// createPost (mode addToQueue | customScheduled, schedulingType automatic,
// assets [{ image: { url } } | { video: { url } }]). post(input) and
// deletePost(input) take { id } per the guides; confirm with a real key.

const ENDPOINT = "https://api.buffer.com";

type Gql<T> = { data?: T; errors?: { message: string }[] };
type MutationResult<K extends string, T> = Record<K, ({ __typename: string; message?: string } & Partial<T>)>;

export class BufferScheduler implements Scheduler {
  readonly name = "buffer" as const;
  constructor(
    private readonly apiKey: string,
    private readonly fetcher: typeof fetch = fetch,
  ) {}

  private async gql<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
    const res = await this.fetcher(ENDPOINT, {
      method: "POST",
      headers: { authorization: `Bearer ${this.apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({ query, variables }),
    });
    const body = (await res.json().catch(() => null)) as Gql<T> | null;
    if (!res.ok) throw schedulerError("Buffer", res.status, body?.errors?.[0]?.message);
    if (body?.errors?.length) throw schedulerError("Buffer", 400, body.errors[0]!.message);
    if (!body?.data) throw schedulerError("Buffer", 502, "empty response");
    return body.data;
  }

  async channels(): Promise<SchedulerChannel[]> {
    const { account } = await this.gql<{ account: { organizations: { id: string }[] } }>(`query { account { organizations { id } } }`);
    const lists = await Promise.all(
      account.organizations.map((o) =>
        this.gql<{ channels: { id: string; name: string; displayName: string | null; service: string; isDisconnected: boolean }[] }>(
          `query Channels($org: OrganizationId!) { channels(input: { organizationId: $org }) { id name displayName service isDisconnected } }`,
          { org: o.id },
        ),
      ),
    );
    return lists.flatMap((l) =>
      l.channels.map((ch) => ({ id: ch.id, platform: toPlatform(ch.service), name: ch.name || ch.displayName || ch.id, connected: !ch.isDisconnected })),
    );
  }

  async schedule(input: ScheduleInput): Promise<{ id: string; dueAt: string | null }> {
    const assets = input.mediaUrls.map((url) => (/\.(mp4|mov|webm)(\?|$)/i.test(url) ? { video: { url } } : { image: { url } }));
    const data = await this.gql<MutationResult<"createPost", { post: { id: string; dueAt: string | null } }>>(
      `mutation Create($input: CreatePostInput!) {
        createPost(input: $input) {
          __typename
          ... on PostActionSuccess { post { id dueAt } }
          ... on MutationError { message }
        }
      }`,
      {
        input: {
          channelId: input.channelId,
          text: input.text,
          schedulingType: "automatic",
          ...(input.dueAt ? { mode: "customScheduled", dueAt: input.dueAt } : { mode: "addToQueue" }),
          ...(assets.length ? { assets } : {}),
        },
      },
    );
    const r = data.createPost;
    if (!r.post) throw schedulerError("Buffer", 400, r.message ?? r.__typename);
    return { id: r.post.id, dueAt: r.post.dueAt ?? null };
  }

  async status(id: string): Promise<RemoteStatus> {
    try {
      const { post } = await this.gql<{ post: { status: string; dueAt: string | null; sentAt: string | null; externalLink: string | null; error: { message: string } | null } | null }>(
        `query Post($id: PostId!) { post(input: { id: $id }) { status dueAt sentAt externalLink error { message } } }`,
        { id },
      );
      if (!post) return { state: "missing" };
      if (post.status === "sent") return { state: "sent", sentAt: post.sentAt ?? new Date().toISOString(), url: post.externalLink };
      if (post.status === "error") return { state: "error", message: post.error?.message ?? "Buffer could not publish this post" };
      return { state: "scheduled", dueAt: post.dueAt };
    } catch (err) {
      if (err instanceof Error && /not ?found/i.test(err.message)) return { state: "missing" };
      throw err;
    }
  }

  async unschedule(id: string): Promise<void> {
    const data = await this.gql<MutationResult<"deletePost", { id: string }>>(
      `mutation Delete($id: PostId!) { deletePost(input: { id: $id }) { __typename ... on DeletePostSuccess { id } ... on MutationError { message } } }`,
      { id },
    );
    const r = data.deletePost;
    if (!r.id && r.__typename !== "NotFoundError") throw schedulerError("Buffer", 400, r.message ?? r.__typename);
  }
}
