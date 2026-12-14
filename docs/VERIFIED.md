# Verified against current docs

Checked before writing code, so the build does not rely on memory. Re-check
anything marked open when its milestone starts.

## 2026-12-04

### Claude Code routine fire endpoint
Source: https://platform.claude.com/docs/en/api/claude-code/routines-fire
- `POST https://api.anthropic.com/v1/claude_code/routines/{routine_id}/fire`; the id is prefixed `trig_`.
- Headers: `Authorization: Bearer sk-ant-oat01-...` (per-routine token), `anthropic-version` required (any from `2023-06-01`; docs show `2026-10-21`), `Content-Type: application/json`. The `anthropic-beta: experimental-cc-routine-2026-04-01` header is accepted but no longer needed.
- Body `{ "text": "..." }`, optional, max 65,536 chars, passed as a literal string.
- Response `{ type: "routine_fire", claude_code_session_id, claude_code_session_url }`.
- Errors: 400 (also when the routine is paused), 401, 403, 404, 429 with `Retry-After`, 500, 503 (not 529).
- Limits: 30 fires/hour per routine (shared with Run now), 100 API fires/hour per account. No idempotency key.
- Difference from the spec: none, apart from the version header value.

### Scheduler is pluggable (differs from the spec)
The spec names Buffer as the only publisher. Surya decided on 2026-12-04 that users bring their own scheduler, so posting goes through the `Scheduler` interface (`apps/api/src/scheduler/types.ts`). Buffer and Postiz are the first adapters; direct posting through platform APIs comes later as another adapter. Columns are vendor-neutral: `posts.scheduler_post_id`, `social_accounts.scheduler_channel_id` and `scheduler_workspace_id`. The adapter is picked by the `SCHEDULER` var. Postiz facts still need checking before its adapter is written.

### Buffer GraphQL API
Sources: https://developers.buffer.com/guides/posts-and-scheduling.md, https://developers.buffer.com/reference.md
- Endpoint `https://api.buffer.com`, `Authorization: Bearer <api key>`.
- `createPost(input: CreatePostInput!)` returns `PostActionSuccess { post }` or a `MutationError` (`InvalidInputError`, `LimitReachedError`, `NotFoundError`, `DuplicateError`, `ChannelRefreshRequired`, `UnauthorizedError`).
- Input: `channelId`, `text`, `schedulingType: automatic`, `mode: addToQueue` or `mode: customScheduled` with `dueAt` (ISO UTC), `assets` (one of `image`, `video`, `document`, `link` per asset), channel-specific `metadata` (threads, first comment).
- **`addToQueue` exists**, so the spec's "use existing posting slots" works without computing slots ourselves. The next-free-slot fallback is not needed unless it fails in practice.
- Read: `post(input: PostInput!)` with `status` (scheduled, sent, error), `sentAt`, `externalLink` (the live URL on the platform), `error { message }`.
- Delete: `deletePost(input: DeletePostInput!)`.
- Channels: `channels(input: { organizationId })` with `id`, `name`, `service`, `organizationId`, `displayName`, `isDisconnected`.
- List: `posts(first, after, input: { organizationId, filter: { status: [...], channelIds: [...] } })`, cursor paging.
- **Metrics are in the public API**: `Post.metrics` (null until sent, refreshed about daily) and `aggregatedPostMetrics`. The guide limits this to personal use with a personal API key, which is our case. The weekly routine can still use the Buffer connector; the Worker could read them too.
- Open: exact `ImageAssetInput` fields (URL key name), `PostInput` and `DeletePostInput` field names, the exact `PostStatus` enum spelling, rate limits, whether X threads publish on the Free plan. Check with a real key in milestone 5.

### Cloudflare Access JWT
Source: https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/
- Header `Cf-Access-Jwt-Assertion`; keys at `https://<team>.cloudflareaccess.com/cdn-cgi/access/certs`; verify `iss` = team domain and `aud` = the application's AUD tag (jose `jwtVerify` with `createRemoteJWKSet`).
- Service tokens send `CF-Access-Client-Id` and `CF-Access-Client-Secret`.
- Open: the docs page does not list service-token JWT claims. The code expects `common_name` = the token's client id and no `email`. Confirm by decoding one real service-token request in milestone 3 and adjust `actorFromClaims` if needed (the Worker fails closed until then).

### Cloudflare platform
- `@cloudflare/vitest-pool-workers` is renamed to `@cloudflare/vitest-plugin`; we use the new package.
- Cloudflare now steers new projects to Workers with static assets rather than Pages. **Change from the spec:** one Worker serves both the dashboard (static assets, from milestone 2) and the API on one hostname. One deploy, one Access application, no CORS. Pages is not used.
- npm 10 crashes resolving vitest's optional peers in this workspace; `.npmrc` sets `legacy-peer-deps=true`.
- Free-tier figures (Workers 100k requests/day, 10 ms CPU; D1 5 GB and daily row caps; R2 10 GB) are taken from the spec. Re-check on the plans page during setup. R2's free tier (10 GB-month, 1M Class A, 10M Class B, free egress and deletes) was checked on 2026-12-10 against developers.cloudflare.com/r2/pricing and is in `packages/shared/src/media.ts`.

## 2026-12-07

### Scheduler adapters (`apps/api/src/scheduler/`)
- Buffer: `account { organizations { id } }`, then `channels(input: { organizationId })` with `id name displayName service isDisconnected`; `createPost` input `channelId`, `text`, `schedulingType: automatic`, `mode: addToQueue | customScheduled` (+ `dueAt`), `assets: [{ image: { url } } | { video: { url } }]` (field shapes from the Buffer MCP tool schema, which mirrors the API). Still open: `post(input: { id })` and `deletePost(input: { id })` input names; check with a real key before the cron uses them.
- Postiz (https://docs.postiz.com/public-api/introduction): base `https://api.postiz.com/public/v1` hosted, `https://<domain>/api/public/v1` self-hosted; `Authorization: <key>` with no Bearer; `GET /integrations` (`id name identifier profile disabled`); `POST /posts` returns `[{ postId, integration }]`; 30 requests an hour. Still open: `DELETE /posts/:id` and the list-posts state fields used by `status()`.
- Account to channel matching: same platform and channel name equal to the handle (no @, any case), never two accounts on one channel.

### AI engine (`apps/api/src/lib/ai-engine.ts`)
- `@anthropic-ai/sdk` 1.17.0 runs in the Worker (adds ~365 KiB gzip to the bundle). Default model `claude-opus-5-5` (override with the `ai.model` setting), effort `medium`, structured output via `betaZodOutputFormat`, server-side refusal fallback (`server-side-fallback-2026-07-01`, `fallbacks: "default"`) on models that accept it.
- The engine runs inside the `/api/runs` request, not `waitUntil`, which stops 30 seconds after the response. Weekly learnings run on every engine since PR 59 (`weeklyWithEngine`, no web needed); no web research in the API engine yet, so `pipelineWarnings` flags web steps when the engine is `anthropic`.

## 2026-12-11

### Buffer post metrics (`BufferScheduler.metrics`)
Sources: https://developers.buffer.com/types/PostMetricType.html, https://developers.buffer.com/types/PostMetricUnit.html, https://developers.buffer.com/guides/efficient-api-usage.html, the reference (`Post.metrics`).
- `Post.metrics: [PostMetric!]` (null until the post is sent) and `Post.metricsUpdatedAt`; `PostMetric { type: PostMetricType!, name, description, unit: PostMetricUnit!, value: Float! }`. Values default to 0 when the network doesn't report one. Refreshed about daily; needs the key's `insights:read` scope.
- `PostMetricType` (current): `impressions`, `reach`, `views`, `reactions`, `likes` (Facebook Like subcount), `comments`, `reposts`, `shares`, `quotes`, `saves`, `clicks`, `follows`, `engagementRate` (percentage), `viewers`, `averageTimeWatched`, `totalTimeWatched`, `postCount` (aggregates only). Deprecated (removal 2026-12-01, read only as a fallback): `favorites`, `retweets`, `reblogs`, `replies`, `link_clicks`, `repins`, `other`.
- `PostMetricUnit`: `count`, `percentage`.
- Our columns: impressions, reach, views, likes = `reactions`, replies = `comments`, reposts, shares, clicks, saves. Engagement rate is computed by us, not read.
- Rate limits: one bucket per key shared with the MCP connector; 429 has `Retry-After`; up to 30 aliased `post` lookups per document. The outbox reads at most 10 posts an hour per workspace, one query each, at +24h, +72h and +7d.
- Postiz: per-post analytics aren't in the public API reference we checked; `metrics()` returns null.

## Quick capture (redesign phase 1)

- Photos on captured ideas are a small JPEG data URL in `notes.photo` (D1), not R2 media: `media.post_id` is required, and keeping a ~150 KB photo in D1 costs nothing and works with R2 off. Served at `GET /api/notes/:id/photo`.
- Android share target uses `method: GET` (title, text, url), so it shares text and links; sharing an image file needs a POST share target and a service worker, left for later. The iPhone Shortcut can send photos.
- Link enrichment is done only by the runner on the owner's computer (`POST /agent/notes/enrich/claim`, `PUT /agent/notes/:id/enrichment`). It writes only a note's enrichment, never a post. With cloud routines or an API key as the engine, links stay unread.
