import type { Stage } from "@postline/shared";

export interface Project {
  id: string;
  name: string;
  slug: string;
  accent: string;
  score_threshold: number;
  rules: { cadence?: { perDay?: number }; persona?: { name?: string }; themes?: string[] };
}

export interface Post {
  id: string;
  project_id: string;
  account_id: string | null;
  stage: Stage;
  format: "image" | "video" | "text" | "thread" | "carousel";
  hook: string;
  body: string;
  thread_json: string | null;
  alt_text: string | null;
  research_json: string | null;
  score: number | null;
  score_json: string | null;
  review_note: string | null;
  scheduled_at: string | null;
  posted_at: string | null;
  platform_url: string | null;
  version: number;
  created_at: string;
  updated_at: string;
}

export interface Account { id: string; project_id: string; platform: string; handle: string; scheduler_channel_id: string | null }
export interface PostEvent { id: string; from_stage: Stage | null; to_stage: Stage; actor: "me" | "routine" | "system"; note: string | null; at: string }
export interface Media { id: string; public_url: string; mime: string; width: number | null; height: number | null }

export interface Run {
  id: string;
  project_id: string | null;
  kind: "create" | "rescore" | "weekly";
  status: "requested" | "running" | "done" | "failed";
  session_url: string | null;
  started_at: string;
  finished_at: string | null;
  summary: string | null;
  error: string | null;
}

export interface Channel {
  accountId: string;
  projectId: string;
  projectName: string;
  accent: string;
  platform: string;
  handle: string;
  days: { date: string; slots: number; scheduled: number; approved: number }[];
  coveredUntil: string | null;
}
export interface Need { kind: "unconnected" | "run_failed" | "sent_back"; title: string; detail: string; href: string; action: string }
export interface UpNext { id: string; project_id: string; account_id: string | null; format: Post["format"]; hook: string; scheduled_at: string }
export interface Today {
  today: string;
  stats: { review: number; scheduled: number; avgScore: number | null; gaps: number };
  coveredUntil: string | null;
  ifApproved: string | null;
  reviewCount: number;
  channels: Channel[];
  needs: Need[];
  learning: string | null;
  nextUp: UpNext[];
  horizonDays: number;
}

export interface Studio {
  counts: Record<"researcher" | "writer" | "designer" | "critic" | "you" | "scheduler" | "analyst", number>;
  sentBack: number;
  waitingForSlot: number;
  activeRun: Run | null;
  runs: Run[];
  learnings: number;
}

export interface ActivityRun { id: string; project_id: string; projectName: string; projectSlug: string; kind: "create" | "rescore" | "weekly"; status: "requested" | "running"; started_at: string; session_url: string | null }
export interface Activity { runs: ActivityRun[]; reviewCount: number }

export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body) headers.set("content-type", "application/json");
  if (import.meta.env.DEV) headers.set("x-dev-actor", "me");
  const res = await fetch(path, { ...init, headers, credentials: "same-origin" });
  const data = (await res.json().catch(() => ({}))) as { error?: { code: string; message: string } };
  if (!res.ok) throw new ApiError(res.status, data.error?.code ?? "http_error", data.error?.message ?? `Request failed (${res.status})`);
  return data as T;
}

const qs = (o: Record<string, string | number | undefined>) => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(o)) if (v !== undefined && v !== "") p.set(k, String(v));
  const s = p.toString();
  return s ? `?${s}` : "";
};

export const api = {
  projects: () => request<{ projects: Project[] }>("/api/projects"),
  accounts: (project?: string) => request<{ accounts: Account[] }>(`/api/accounts${qs({ project })}`),
  posts: (o: { project?: string; stage?: string; q?: string; page?: number; pageSize?: number }) =>
    request<{ posts: Post[]; total: number; page: number; pageSize: number }>(`/api/posts${qs(o)}`),
  post: (id: string) => request<{ post: Post; events: PostEvent[]; media: Media[] }>(`/api/posts/${id}`),
  transition: (id: string, body: { to: Stage; version: number; note?: string }) =>
    request<{ post: Post }>(`/api/posts/${id}/transition`, { method: "POST", body: JSON.stringify(body) }),
  edit: (id: string, body: { version: number; hook?: string; body?: string; altText?: string | null; accountId?: string | null }) =>
    request<{ post: Post }>(`/api/posts/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  today: (project?: string) => request<Today>(`/api/today${qs({ project })}`),
  activity: (project?: string) => request<Activity>(`/api/activity${qs({ project })}`),
  studio: (project: string) => request<Studio>(`/api/studio${qs({ project })}`),
  runs: (project?: string) => request<{ runs: Run[] }>(`/api/runs${qs({ project })}`),
  startRun: (body: { kind: "create"; projectId: string; count: number; focus?: string } | { kind: "rescore"; postId: string }) =>
    request<{ run: Run }>("/api/runs", { method: "POST", body: JSON.stringify(body) }),
};
