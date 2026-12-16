import type { MediaStopAt, MediaUsage, Parts, Pipeline, RunnerInventory, Platform, PostMetrics, ProjectRules, Skill, Stage, CaptureKind, CaptureSource, EnrichStatus, Output } from "@postline/shared";
export type { MediaStopAt, MediaUsage } from "@postline/shared";

export interface SetupState {
  workspace: { name: string; timeZone: string; parts: Parts; createdAt?: string };
  completed: boolean;
  steps: { project: boolean; accounts: boolean; scheduler: boolean; ai: boolean };
  counts: { projects: number; accounts: number };
}

export type SchedulerProvider = "buffer" | "postiz" | "none";
export type AiEngine = "anthropic" | "routines" | "local";
export type RoutineKind = "create" | "rescore" | "weekly";
export interface WorkspaceConfig {
  scheduler: { provider: SchedulerProvider | null; url: string; hasKey: boolean; autoSend: boolean; queueLimit: number | null; queueLimitDefault: boolean };
  ai: { engine: AiEngine | null; model: string | null; hasKey: boolean; localSeen: string | null; offlineFallback: boolean; inventory: RunnerInventory | null; routines: Record<RoutineKind, { id: string; hasToken: boolean }> };
}

export interface LibraryItem {
  id: string; root_id: string; path: string; kind: "video" | "photo"; name: string; description: string; tags: string[]; folder: string | null;
  taken_at: string | null; duration_s: number | null; width: number | null; height: number | null; bytes: number | null;
  status: "review" | "approved" | "never"; duplicate_of: string | null; used_at: string | null; used_post_id: string | null; created_at: string; updated_at: string; has_thumb: number;
}
export interface LibraryItemDetail extends LibraryItem { transcript: string | null; moments: { at: number; end?: number; text: string }[]; file: string; duplicate: { id: string; name: string } | null }
export interface LibraryRoot { id: string; path: string; created_at: string; scan_status: "queued" | "working" | "done" | "failed"; scanned_at: string | null; scan_error: string | null; files_found: number; files_left: number; items: number }
export interface LibraryOverview {
  counts: { total: number; videos: number; photos: number; review: number; approved: number; never: number; used: number };
  folders: { name: string; n: number }[];
  roots: LibraryRoot[];
  runner: { lastSeen: string | null; online: boolean; tools: { claude?: boolean; ffmpeg?: boolean; ytdlp?: boolean; whisper?: boolean } | null; setup: string };
}
export interface LibraryQuery { q?: string; status?: "review" | "approved" | "never" | "all"; kind?: "video" | "photo"; folder?: string; page: number; pageSize: number }

export interface Note {
  id: string;
  project_id: string;
  body: string;
  url: string | null;
  created_at: string;
  used_at: string | null;
  used_post_id: string | null;
  archived_at: string | null;
  kind?: CaptureKind;
  source?: CaptureSource;
  has_photo?: number;
  enrich_status?: EnrichStatus | null;
  enrich_json?: string | null;
  enriched_at?: string | null;
}
export interface CaptureInput { project?: string; text?: string; url?: string; photo?: string; kind?: CaptureKind; source?: CaptureSource }
export type NoteStatus = "new" | "used" | "archived" | "all";

export type SkillItem = Skill & { createdAt: string | null; updatedAt: string | null };
export interface SkillSource { text?: string; url?: string; name?: string; description?: string; body?: string; preview?: boolean }

export interface Project {
  id: string;
  name: string;
  slug: string;
  accent: string;
  score_threshold: number;
  rules: ProjectRules;
  /** The first of `pipelines`. */
  pipeline: Pipeline;
  /** Every pipeline of the project, in order; each has its own steps and schedule. */
  pipelines: Pipeline[];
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
  /** Postline's own free checks ({ rules, slop }), set on posts written by hand and on edits. */
  checks_json?: string | null;
  review_note: string | null;
  /** Files on the post (list results only). */
  media_count?: number;
  /** The first image on the post (list results only), for cards. */
  thumb_url?: string | null;
  /** The run that wrote it; null for a post written by hand. */
  run_id?: string | null;
  scheduled_at: string | null;
  posted_at: string | null;
  platform_url: string | null;
  /** The pipeline whose run drafted it. */
  pipeline_id?: string | null;
  /** post, or a script, clip picks or reel a recipe made (those stay in Postline). Absent on old rows means post. */
  output?: Output;
  version: number;
  created_at: string;
  updated_at: string;
  /** Posted posts in lists: the latest numbers from the scheduler, or null before the first read. */
  metrics?: MetricsCapture | null;
}

/** One read of a sent post's numbers (about +24h, +72h and +7d after it went out). */
export interface MetricsCapture extends PostMetrics { post_id: string; captured_at: string }

export interface MetricsRow extends PostMetrics {
  postId: string; projectId: string; pipelineId: string | null; format: Post["format"]; hook: string; score: number | null;
  postedAt: string; url: string | null; capturedAt: string | null; engagements: number; engagementRate: number | null;
}
export interface Learning { id: string; project_id: string; week_of: string; insight: string; evidence: string[]; created_at: string }
export interface MetricsReport {
  totals: { posts: number; measured: number; impressions: number; engagements: number; engagementRate: number | null };
  posts: MetricsRow[];
}

export interface SchedulerChannel { id: string; platform: string; name: string; connected: boolean }
export interface Account { id: string; project_id: string; platform: Platform; handle: string; scheduler_channel_id: string | null }
export interface PostEvent { id: string; from_stage: Stage | null; to_stage: Stage; actor: "me" | "routine" | "system"; note: string | null; at: string }
export interface Media { id: string; post_id: string; public_url: string; mime: string; bytes: number; width: number | null; height: number | null; duration_s: number | null; created_at: string }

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
  /** What the run was started with: count, focus, plan and the pipeline steps. */
  input_json?: string | null;
  /** What the run used (runUsageSchema), when its engine reported it. */
  usage_json?: string | null;
  /** The leg the run is on, for a pipeline in several sessions (1 otherwise). */
  leg?: number;
}

export interface RunEvent {
  seq: number;
  at: string;
  type: "note" | "search" | "fetch" | "api" | "tool" | "error" | "result";
  text: string;
  /** The pipeline step Claude said it was on, when it reports one. */
  step?: string | null;
}

export interface RunPost {
  id: string;
  hook: string;
  score: number | null;
  created_at: string;
  updated_at: string;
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
/** One save in a pipeline's history (the last 10), newest first. */
export interface PipelineVersion {
  id: string;
  /** save, restore, or before = the pipeline as it was before history started. */
  action: "save" | "restore" | "before";
  /** "me", "agent:<token name>", or null for a "before" version. */
  savedBy: string | null;
  restoredFrom: string | null;
  createdAt: string;
  restorable: boolean;
  current: boolean;
  /** What changed from the save before it, in plain words. */
  changes: string[];
  pipeline: Pipeline | null;
}

export interface Need { kind: "unconnected" | "run_failed" | "sent_back" | "setup_scheduler" | "setup_ai" | "pipeline_not_ready" | "first_run" | "auto_send_off" | "send_failed"; title: string; detail: string; href: string; action: string }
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

export interface AgentToken { id: string; name: string; hint: string; created_at: string; last_used_at: string | null; revoked_at: string | null; client_id: string | null }
/** An app asking to connect over OAuth, for the Allow screen. */
export interface ConnectRequest { id: string; app: string; redirectHost: string; local: boolean; expiresAt: string }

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

export type ChatStatus = "queued" | "running" | "done" | "failed" | "stopped";
export type ChatRunner = "online" | "update" | "offline";
/** One change Claude made for a chat request, shown as a card. before/after depend on the kind. */
export interface ChatAction {
  id: string;
  kind: "edit" | "move" | "rule" | "run" | "note" | "post";
  refId: string;
  projectId: string | null;
  before: Record<string, unknown> | null;
  after: Record<string, unknown> | null;
  undone: boolean;
  canUndo: boolean;
  at: string;
}
/** One request to Claude in the chat, with its answer and what it changed. */
export interface ChatJob {
  id: string; projectId: string | null; screen: string | null; postId: string | null; text: string; status: ChatStatus;
  activity: string | null; reply: string | null; next: string[]; error: string | null; createdAt: string; startedAt: string | null; finishedAt: string | null;
  actions: ChatAction[];
}
export interface ChatState { jobs: ChatJob[]; runner: { state: ChatRunner; lastSeen: string | null } }

export const api = {
  chat: () => request<ChatState>("/api/chat"),
  ask: (body: { text: string; project?: string; screen?: string; postId?: string }) =>
    request<{ job: ChatJob; runner: ChatState["runner"] }>("/api/chat", { method: "POST", body: JSON.stringify(body) }),
  stopChat: (id: string) => request<object>(`/api/chat/${id}/stop`, { method: "POST" }),
  clearChat: () => request<object>("/api/chat", { method: "DELETE" }),
  undoChat: (actionId: string) => request<object>(`/api/chat/actions/${actionId}/undo`, { method: "POST" }),
  projects: () => request<{ projects: Project[] }>("/api/projects"),
  accounts: (project?: string) => request<{ accounts: Account[] }>(`/api/accounts${qs({ project })}`),
  posts: (o: { project?: string; stage?: string; q?: string; page?: number; pageSize?: number }) =>
    request<{ posts: Post[]; total: number; page: number; pageSize: number }>(`/api/posts${qs(o)}`),
  post: (id: string) => request<{ post: Post; events: PostEvent[]; media: Media[]; needsMedia?: boolean; notes?: Pick<Note, "id" | "body" | "url">[]; clips?: Pick<LibraryItem, "id" | "name" | "kind">[]; metrics?: MetricsCapture[] }>(`/api/posts/${id}`),
  learnings: (project?: string) => request<{ learnings: Learning[] }>(`/api/learnings?project=${encodeURIComponent(project ?? "all")}`),
  metrics: (o: { project?: string; from?: string; to?: string }) =>
    request<MetricsReport>(`/api/metrics?${new URLSearchParams(Object.entries(o).filter(([, v]) => v) as [string, string][]).toString()}`),
  notes: (o: { project: string; status: NoteStatus; q?: string; page: number; pageSize: number }) =>
    request<{ notes: Note[]; total: number }>(`/api/notes?${new URLSearchParams({ project: o.project, status: o.status, q: o.q ?? "", page: String(o.page), pageSize: String(o.pageSize) })}`),
  addNote: (body: { project: string; body: string; url?: string }) => request<{ note: Note }>("/api/notes", { method: "POST", body: JSON.stringify(body) }),
  updateNote: (id: string, body: { body?: string; url?: string; archived?: boolean; used?: boolean }) =>
    request<{ note: Note }>(`/api/notes/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  capture: (body: CaptureInput) => request<{ note: Note; project: { id: string; slug: string; name: string } }>("/api/capture", { method: "POST", body: JSON.stringify(body) }),
  notePhotoUrl: (id: string) => `/api/notes/${id}/photo`,
  wallpaperInfo: () => request<{ wallpaper: { v: string; hue: number | null } | null }>("/api/wallpaper/info"),
  putWallpaper: (body: { photo: string; hue: number | null }) => request<{ wallpaper: { v: string; hue: number | null } }>("/api/wallpaper", { method: "PUT", body: JSON.stringify(body) }),
  deleteWallpaper: () => request<{ ok: true }>("/api/wallpaper", { method: "DELETE" }),
  deleteNote: (id: string) => request<{ ok: true }>(`/api/notes/${id}`, { method: "DELETE" }),
  library: (o: LibraryQuery) => {
    const p = new URLSearchParams({ page: String(o.page), pageSize: String(o.pageSize), status: o.status ?? "all" });
    if (o.q) p.set("q", o.q);
    if (o.kind) p.set("kind", o.kind);
    if (o.folder) p.set("folder", o.folder);
    return request<{ items: LibraryItem[]; total: number }>(`/api/library?${p}`);
  },
  libraryOverview: () => request<LibraryOverview>("/api/library/overview"),
  libraryItem: (id: string) => request<{ item: LibraryItemDetail }>(`/api/library/${id}`),
  libraryThumbUrl: (id: string) => `/api/library/${id}/thumb`,
  updateLibraryItem: (id: string, body: { status?: LibraryItem["status"]; name?: string; description?: string; tags?: string[]; folder?: string | null }) =>
    request<{ item: LibraryItemDetail }>(`/api/library/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  deleteLibraryItem: (id: string) => request<{ ok: true }>(`/api/library/${id}`, { method: "DELETE" }),
  addLibraryRoot: (path: string) => request<{ root: LibraryRoot }>("/api/library/roots", { method: "POST", body: JSON.stringify({ path }) }),
  scanLibraryRoot: (id: string) => request<{ root: LibraryRoot }>(`/api/library/roots/${id}/scan`, { method: "POST" }),
  removeLibraryRoot: (id: string) => request<{ ok: true }>(`/api/library/roots/${id}`, { method: "DELETE" }),
  skills: () => request<{ skills: SkillItem[] }>("/api/skills"),
  addSkill: (body: SkillSource) => request<{ skill: SkillItem }>("/api/skills", { method: "POST", body: JSON.stringify(body) }),
  deleteSkill: (id: string) => request<{ ok: true }>(`/api/skills/${id}`, { method: "DELETE" }),
  transition: (id: string, body: { to: Stage; version: number; note?: string }) =>
    request<{ post: Post }>(`/api/posts/${id}/transition`, { method: "POST", body: JSON.stringify(body) }),
  edit: (id: string, body: { version: number; hook?: string; body?: string; altText?: string | null; accountId?: string | null }) =>
    request<{ post: Post }>(`/api/posts/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  today: (project?: string) => request<Today>(`/api/today${qs({ project })}`),
  activity: (project?: string) => request<Activity>(`/api/activity${qs({ project })}`),
  studio: (project: string) => request<Studio>(`/api/studio${qs({ project })}`),
  runs: (project?: string) => request<{ runs: Run[] }>(`/api/runs${qs({ project })}`),
  run: (id: string) => request<{ run: Run; events: RunEvent[]; postCount: number; posts?: RunPost[] }>(`/api/runs/${id}`),
  setup: () => request<SetupState>("/api/setup"),
  updateWorkspace: (body: { name?: string; timeZone?: string; parts?: Partial<Parts> }) => request<{ workspace: { name: string; timeZone: string; parts: Parts } }>("/api/workspace", { method: "PATCH", body: JSON.stringify(body) }),
  completeSetup: () => request<{ completed: true }>("/api/setup/complete", { method: "POST" }),
  createProject: (body: { name: string; rules?: Partial<ProjectRules>; scoreThreshold?: number }) =>
    request<{ project: Project }>("/api/projects", { method: "POST", body: JSON.stringify(body) }),
  updateProject: (id: string, body: { name?: string; rules?: ProjectRules; scoreThreshold?: number; accent?: string }) =>
    request<{ project: Project }>(`/api/projects/${id}`, { method: "PATCH", body: JSON.stringify(body) }),
  savePipeline: (id: string, body: { pipeline: Pipeline; scoreThreshold: number }) =>
    request<{ pipeline: Pipeline; pipelines: Pipeline[]; scoreThreshold: number }>(`/api/projects/${id}/pipeline`, { method: "PUT", body: JSON.stringify(body) }),
  createPipeline: (id: string, body: { name: string; template?: string; copyOf?: string }) =>
    request<{ pipeline: Pipeline; pipelines: Pipeline[] }>(`/api/projects/${id}/pipelines`, { method: "POST", body: JSON.stringify(body) }),
  pipelineVersions: (id: string, pipelineId: string) => request<{ pipelineId: string; versions: PipelineVersion[] }>(`/api/projects/${id}/pipelines/${pipelineId}/versions`),
  restorePipelineVersion: (id: string, pipelineId: string, versionId: string) =>
    request<{ pipeline: Pipeline; pipelines: Pipeline[]; scoreThreshold: number }>(`/api/projects/${id}/pipelines/${pipelineId}/versions/${versionId}/restore`, { method: "POST" }),
  deletePipeline: (id: string, pipelineId: string) => request<{ ok: true; pipelines: Pipeline[] }>(`/api/projects/${id}/pipelines/${pipelineId}`, { method: "DELETE" }),
  archiveProject: (id: string) => request<void>(`/api/projects/${id}`, { method: "DELETE" }),
  addAccount: (projectId: string, body: { platform: Platform; handle: string }) =>
    request<{ account: Account }>(`/api/projects/${projectId}/accounts`, { method: "POST", body: JSON.stringify(body) }),
  removeAccount: (id: string) => request<void>(`/api/accounts/${id}`, { method: "DELETE" }),
  linkAccount: (id: string, schedulerChannelId: string | null) =>
    request<{ account: Account }>(`/api/accounts/${id}`, { method: "PATCH", body: JSON.stringify({ schedulerChannelId }) }),
  schedulerChannels: () => request<{ provider: SchedulerProvider; channels: SchedulerChannel[] }>("/api/scheduler/channels"),
  matchChannels: () =>
    request<{ provider: SchedulerProvider; channels: SchedulerChannel[]; matched: number; accounts: Account[] }>("/api/scheduler/match", { method: "POST" }),
  config: () => request<WorkspaceConfig>("/api/settings"),
  saveScheduler: (body: { provider: SchedulerProvider; url?: string; apiKey?: string }) =>
    request<WorkspaceConfig>("/api/settings/scheduler", { method: "PUT", body: JSON.stringify(body) }),
  saveAutoSend: (on: boolean) => request<WorkspaceConfig>("/api/settings/auto-send", { method: "PUT", body: JSON.stringify({ on }) }),
  saveAi: (body: { engine: AiEngine; apiKey?: string; offlineFallback?: boolean; routines?: Partial<Record<RoutineKind, { id: string; token?: string }>> }) =>
    request<WorkspaceConfig>("/api/settings/ai", { method: "PUT", body: JSON.stringify(body) }),
  mediaUsage: () => request<MediaUsage>("/api/media/usage"),
  saveQueueLimit: (limit: number | null | "default") => request<WorkspaceConfig>("/api/settings/queue-limit", { method: "PUT", body: JSON.stringify({ limit }) }),
  saveMediaStopAt: (stopAt: MediaStopAt) => request<MediaUsage>("/api/settings/media", { method: "PUT", body: JSON.stringify({ stopAt }) }),
  agentTokens: () => request<{ tokens: AgentToken[] }>("/api/agent-tokens"),
  createAgentToken: (name: string) => request<{ token: AgentToken; secret: string }>("/api/agent-tokens", { method: "POST", body: JSON.stringify({ name }) }),
  revokeAgentToken: (id: string) => request<void>(`/api/agent-tokens/${id}`, { method: "DELETE" }),
  connectRequest: (id: string) => request<{ request: ConnectRequest }>(`/api/oauth/requests/${id}`),
  answerConnect: (v: { id: string; allow: boolean }) => request<{ redirect: string }>(`/api/oauth/requests/${v.id}/${v.allow ? "approve" : "deny"}`, { method: "POST" }),
  retryRun: (v: { id: string; note?: string; leg?: number }) =>
    request<{ run: Run }>(`/api/runs/${v.id}/retry`, { method: "POST", body: JSON.stringify({ note: v.note || undefined, leg: v.leg }) }),
  startRun: (body: { kind: "create"; projectId: string; pipelineId?: string; count?: number; focus?: string } | { kind: "rescore"; postId: string }) =>
    request<{ run: Run }>("/api/runs", { method: "POST", body: JSON.stringify(body) }),
};
