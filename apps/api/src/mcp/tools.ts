import { z } from "zod";
import { FORMATS, OUTPUTS, PLATFORMS, PROJECT_ACCENTS, STAGES } from "@postline/shared";

// Every MCP tool is a thin wrapper over one or two /api routes, so an agent can
// do exactly what the owner can in the app (same validation, same rules),
// minus what agent tokens are refused: approving, scheduling, keys, turning on
// sending, minting tokens. Think of each entry as a controller method that
// forwards to the REST layer.

/** Calls the app's own /api as the same agent. Returns parsed JSON or throws ToolError. */
export type ApiCall = (method: string, path: string, body?: unknown) => Promise<unknown>;

export class ToolError extends Error {}

export interface Tool {
  name: string;
  title: string;
  description: string;
  input: z.ZodObject;
  readOnly?: boolean;
  destructive?: boolean;
  run: (args: Record<string, unknown>, api: ApiCall) => Promise<unknown>;
}

const enc = encodeURIComponent;
const qs = (params: Record<string, unknown>) => {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== null && v !== "") p.set(k, String(v));
  const s = p.toString();
  return s ? `?${s}` : "";
};

const project = z.string().min(1).describe("Project id or slug (see list_projects)");
const projectOrAll = z.string().min(1).optional().describe('Project id or slug. Leave out (or "all") for every project');
const version = z.number().int().positive().describe("The post's current version, from get_post or list_posts. A stale version gets a conflict error: read it again");

// Deterministic order (the spec asks for it): grouped the way the app is, read tools first in each group.
export const TOOLS: Tool[] = [
  // Overview
  {
    name: "get_today",
    title: "Today",
    description: "The Today screen: how many days each channel is covered, what needs the owner (failed runs, runs that can't start because the owner's computer is offline, pipelines not ready, posts waiting, approved image or video posts with no file that won't be sent), review count and the next scheduled posts. Start here.",
    input: z.object({ project: projectOrAll }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/today${qs({ project: a.project ?? "all" })}`),
  },
  {
    name: "get_setup_status",
    title: "Setup status",
    description: "Which setup steps are done (project, accounts, scheduler, AI engine), the workspace name and its time zone.",
    input: z.object({}),
    readOnly: true,
    run: (_a, api) => api("GET", "/api/setup"),
  },
  {
    name: "get_activity",
    title: "Activity",
    description: "Runs going on right now and how many posts wait for review.",
    input: z.object({ project: projectOrAll }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/activity${qs({ project: a.project ?? "all" })}`),
  },
  {
    name: "get_studio",
    title: "Studio overview",
    description: "One project's pipeline at a glance: posts per stage, sent-back drafts, the active run, the last 10 runs and how many learnings exist. Use it for analytics.",
    input: z.object({ project }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/studio${qs({ project: a.project })}`),
  },
  {
    name: "get_metrics",
    title: "Metrics",
    description: "How posted posts did, read from the scheduler about 24 hours, 3 days and 7 days after they went out: totals (posts, impressions, engagements, engagement rate) and one row per post with its latest numbers, format, score and pipeline. Read only.",
    input: z.object({
      project: projectOrAll,
      from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("First day posted, YYYY-MM-DD"),
      to: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional().describe("Last day posted, YYYY-MM-DD"),
    }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/metrics${qs({ project: a.project ?? "all", from: a.from, to: a.to })}`),
  },
  {
    name: "get_learnings",
    title: "Learnings",
    description: "What the weekly review learned from how posts did (1-3 a week per project), newest first, each with the post ids that show it. Runs read these when they draft. Read only.",
    input: z.object({ project: projectOrAll }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/learnings${qs({ project: a.project ?? "all" })}`),
  },
  {
    name: "rename_workspace",
    title: "Rename workspace",
    description: "Renames the workspace.",
    input: z.object({ name: z.string().min(1).max(80) }),
    run: (a, api) => api("PATCH", "/api/workspace", { name: a.name }),
  },
  {
    name: "set_time_zone",
    title: "Set time zone",
    description: "Sets the workspace's time zone (an IANA name like Europe/London or America/New_York). Pipeline schedules, Home and the calendar use it. get_setup_status shows the current one.",
    input: z.object({ timeZone: z.string().min(1).max(64) }),
    run: (a, api) => api("PATCH", "/api/workspace", { timeZone: a.timeZone }),
  },
  {
    name: "set_parts",
    title: "Pick the parts in use",
    description: "Switches parts of the app on or off for the whole workspace: ideas, library, plan (calendar and board) and learn (results). Parts that are off leave the menu; their data stays. Make (recipes) is always on. Send only the parts to change. get_setup_status shows the current ones.",
    input: z.object({ ideas: z.boolean().optional(), library: z.boolean().optional(), plan: z.boolean().optional(), learn: z.boolean().optional() }),
    run: (a, api) => api("PATCH", "/api/workspace", { parts: a }),
  },
  {
    name: "complete_setup",
    title: "Finish setup",
    description: "Marks first-run setup as done (needs at least one project). Skipped steps stay as to-dos on Today.",
    input: z.object({}),
    run: (_a, api) => api("POST", "/api/setup/complete"),
  },

  // Projects
  {
    name: "list_projects",
    title: "List projects",
    description: "Every project with its settings (rules: about, audience, persona, tone, themes, guardrails, cadence) and pipeline.",
    input: z.object({}),
    readOnly: true,
    run: (_a, api) => api("GET", "/api/projects"),
  },
  {
    name: "get_project",
    title: "Get project",
    description: "One project with its settings, pipeline and social accounts.",
    input: z.object({ project }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/projects/${enc(String(a.project))}`),
  },
  {
    name: "create_project",
    title: "Create project",
    description: "Creates a project. `rules` is optional and merged over sensible defaults; a new project starts with the basic pipeline template.",
    input: z.object({
      name: z.string().min(1).max(60),
      accent: z.enum(PROJECT_ACCENTS).optional(),
      scoreThreshold: z.number().int().min(0).max(100).optional().describe("Drafts scoring under this stay out of review. Default 70"),
      rules: z.record(z.string(), z.unknown()).optional().describe("Partial project settings, same shape as `rules` in get_project"),
    }),
    run: (a, api) => api("POST", "/api/projects", a),
  },
  {
    name: "update_project",
    title: "Update project settings",
    description: "Changes a project's name, accent, score bar or settings. `rules` is merged key by key over the current settings (top-level keys you leave out stay as they are; a key you give replaces that whole key).",
    input: z.object({
      project,
      name: z.string().min(1).max(60).optional(),
      accent: z.enum(PROJECT_ACCENTS).optional(),
      scoreThreshold: z.number().int().min(0).max(100).optional(),
      rules: z.record(z.string(), z.unknown()).optional().describe("Partial settings: about, audience, persona, tone, themes, banned, facts, links, hashtags, cadence, visuals, platforms, currencies. facts is a list of true statements about the product (features, prices, dates, plans), up to 40 of 300 characters; drafts may only claim what is in it or a source"),
    }),
    run: async (a, api) => {
      const path = `/api/projects/${enc(String(a.project))}`;
      let rules: unknown;
      if (a.rules) {
        const current = (await api("GET", path)) as { project: { rules: Record<string, unknown> } };
        rules = { ...current.project.rules, ...(a.rules as Record<string, unknown>) };
      }
      return api("PATCH", path, { name: a.name, accent: a.accent, scoreThreshold: a.scoreThreshold, rules });
    },
  },
  {
    name: "archive_project",
    title: "Archive project",
    description: "Archives a project: it disappears from the app and stops running. Ask the owner first.",
    input: z.object({ project }),
    destructive: true,
    run: async (a, api) => {
      await api("DELETE", `/api/projects/${enc(String(a.project))}`);
      return { archived: true };
    },
  },

  // Accounts and scheduler channels
  {
    name: "list_accounts",
    title: "List social accounts",
    description: "Social accounts, with the scheduler channel each is linked to.",
    input: z.object({ project: projectOrAll }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/accounts${qs({ project: a.project ?? "all" })}`),
  },
  {
    name: "add_account",
    title: "Add social account",
    description: "Adds a social account (platform + handle) to a project.",
    input: z.object({
      project,
      platform: z.enum(PLATFORMS),
      handle: z.string().min(1).max(100).describe("Like @yourbrand"),
      schedulerChannelId: z.string().max(200).optional().describe("From list_scheduler_channels, to link it now"),
    }),
    run: (a, api) => api("POST", `/api/projects/${enc(String(a.project))}/accounts`, { platform: a.platform, handle: a.handle, schedulerChannelId: a.schedulerChannelId ?? null }),
  },
  {
    name: "update_account",
    title: "Update social account",
    description: "Changes an account's handle or the scheduler channel it posts through (null unlinks it).",
    input: z.object({ accountId: z.string().min(1), handle: z.string().min(1).max(100).optional(), schedulerChannelId: z.string().max(200).nullable().optional() }),
    run: (a, api) => api("PATCH", `/api/accounts/${enc(String(a.accountId))}`, { handle: a.handle, schedulerChannelId: a.schedulerChannelId }),
  },
  {
    name: "remove_account",
    title: "Remove social account",
    description: "Removes a social account from its project. Ask the owner first.",
    input: z.object({ accountId: z.string().min(1) }),
    destructive: true,
    run: async (a, api) => {
      await api("DELETE", `/api/accounts/${enc(String(a.accountId))}`);
      return { removed: true };
    },
  },
  {
    name: "list_scheduler_channels",
    title: "List scheduler channels",
    description: "What the connected scheduler can post to, read live from it.",
    input: z.object({}),
    readOnly: true,
    run: (_a, api) => api("GET", "/api/scheduler/channels"),
  },
  {
    name: "match_scheduler_channels",
    title: "Match accounts to channels",
    description: "Links every unlinked account to the scheduler channel with the same handle on the same platform.",
    input: z.object({}),
    run: (_a, api) => api("POST", "/api/scheduler/match"),
  },

  // Pipeline
  {
    name: "get_pipeline_schema",
    title: "Pipeline schema",
    description: "JSON Schema of a pipeline, every step type (what it does, its default tools and settings) and the templates. Each Claude step can pick its own tools (web search, read pages, Postline data, files, code, helper agents, skills on the computer, connectors) and name the skills and connectors it may use, and can follow up to 5 Postline skills by id (cfg.skillIds; see list_skills). A custom step is a freeform step: instructions says what Claude does; on any Claude step, cfg.handoff says what it hands to the next step, which then starts from it. Sessions: step.session 'new' starts a fresh Claude session at that step, so a later session judges the drafts with fresh eyes (only this run's posts cross over); cfg.mode 'code' on a rules or slop step runs that check in Postline for free between sessions. The 'judge' template (Make and judge) shows both; the sessions field explains them. What a pipeline ends in is pipeline.makes (outputs lists them): post (default, goes to the scheduler once approved), script (scripts to film: Write scripts step), clips (clip picks from the footage Library) or reel; only posts ever reach the scheduler, so a pipeline that makes anything else has Your review and no Schedule step. Steps with needs (Find clips, Cut the reel) can't run until those parts ship. Templates are the prebuilt recipes; each says what it makes. Read this before building a pipeline.",
    input: z.object({}),
    readOnly: true,
    run: (_a, api) => api("GET", "/api/pipeline/schema"),
  },
  {
    name: "get_pipeline",
    title: "Get pipeline",
    description: "One of a project's pipelines (steps, when it starts), the ids and names of its other pipelines, and the score bar. Without pipeline, the first one.",
    input: z.object({ project, pipeline: z.string().max(40).optional().describe("Pipeline id, like main or reels") }),
    readOnly: true,
    run: async (a, api) => {
      const { project: p } = (await api("GET", `/api/projects/${enc(String(a.project))}`)) as { project: { id: string; name: string; pipelines: { id: string; name: string }[]; score_threshold: number } };
      const pipeline = p.pipelines.find((x) => x.id === a.pipeline) ?? p.pipelines[0];
      return { project: { id: p.id, name: p.name }, pipeline, pipelines: p.pipelines.map(({ id, name }) => ({ id, name })), scoreThreshold: p.score_threshold };
    },
  },
  {
    name: "validate_pipeline",
    title: "Check a pipeline",
    description: "Checks a pipeline without saving: schema errors, then what would stop a run (problems, the editor's ready check), then warnings that don't block a run, such as a check step placed after Score, or a web step (search or read) while the engine is an API key, which can't search. legs shows how a run would split into Claude sessions and checks in Postline. Give a project to check its settings too.",
    input: z.object({ pipeline: z.record(z.string(), z.unknown()), project: project.optional() }),
    readOnly: true,
    run: (a, api) => api("POST", "/api/pipeline/validate", a),
  },
  {
    name: "save_pipeline",
    title: "Save pipeline",
    description: "Replaces one of a project's pipelines, matched by pipeline.id (main when left out; a new id adds a pipeline), and optionally the score bar. Validate first. The owner's review step is always kept before scheduling.",
    input: z.object({ project, pipeline: z.record(z.string(), z.unknown()), scoreThreshold: z.number().int().min(0).max(100).optional() }),
    run: (a, api) => api("PUT", `/api/projects/${enc(String(a.project))}/pipeline`, { pipeline: a.pipeline, scoreThreshold: a.scoreThreshold }),
  },

  {
    name: "create_pipeline",
    title: "Add a pipeline",
    description: "Adds a pipeline to a project, for example one for reels next to one for text posts. Starts from a template, the prebuilt recipes (get_pipeline_schema lists them; basic by default; scripts writes scripts to film; empty keeps only Your review and Schedule, for building it step by step) or a copy of one of the project's pipelines. makes sets what it ends in (post, script, clips, reel); left out, the template's or the copy's. It has no schedule until you save one.",
    input: z.object({ project, name: z.string().min(1).max(60), template: z.string().max(40).optional(), copyOf: z.string().max(40).optional().describe("Id of a pipeline to copy"), makes: z.enum(OUTPUTS).optional().describe("What it ends in: post, script, clips or reel") }),
    run: (a, api) => api("POST", `/api/projects/${enc(String(a.project))}/pipelines`, { name: a.name, template: a.template, copyOf: a.copyOf, makes: a.makes }),
  },
  {
    name: "delete_pipeline",
    title: "Remove a pipeline",
    description: "Removes one of a project's pipelines. Its past runs and drafts stay. Removing the last leaves the project with none until you create one.",
    input: z.object({ project, pipeline: z.string().min(1).max(40) }),
    run: (a, api) => api("DELETE", `/api/projects/${enc(String(a.project))}/pipelines/${enc(String(a.pipeline))}`),
  },

  {
    name: "list_pipeline_versions",
    title: "Pipeline history",
    description: "The last 10 saves of one of a project's pipelines, newest first: when, who saved it (me = the owner in the app, agent:<name> = an agent), what changed from the save before, and the full pipeline. The newest is the current one (current: true). Use restore_pipeline_version to put one back.",
    input: z.object({ project, pipeline: z.string().min(1).max(40).describe("Pipeline id, like main or reels") }),
    readOnly: true,
    run: async (a, api) => {
      const r = (await api("GET", `/api/projects/${enc(String(a.project))}/pipelines/${enc(String(a.pipeline))}/versions`)) as { versions: { pipeline: unknown }[] };
      // The full pipeline of every version is long: keep it on the newest only and say how to see another.
      return { ...r, versions: r.versions.map((v, i) => (i === 0 ? v : { ...v, pipeline: undefined })), note: "Only the newest version includes its steps. Restoring puts a version back as a new save, which can itself be undone." };
    },
  },
  {
    name: "restore_pipeline_version",
    title: "Restore a pipeline version",
    description: "Puts an older save of a pipeline back (from list_pipeline_versions). It's saved as a new version, so it can be undone the same way. Tell the owner what changed back.",
    input: z.object({ project, pipeline: z.string().min(1).max(40), version: z.string().min(1).max(40).describe("Version id from list_pipeline_versions") }),
    run: (a, api) => api("POST", `/api/projects/${enc(String(a.project))}/pipelines/${enc(String(a.pipeline))}/versions/${enc(String(a.version))}/restore`),
  },

  // Runs
  {
    name: "start_run",
    title: "Start a run",
    description: "Starts the pipeline. kind create = research and draft posts for a project (count 1 makes a test run); rescore = score one post again; weekly = the weekly review of a project's results, which writes 1-3 learnings (needs 5 posted posts with numbers).",
    input: z.object({
      kind: z.enum(["create", "rescore", "weekly"]),
      project: project.optional().describe("Needed for create and weekly"),
      pipeline: z.string().max(40).optional().describe("Which of the project's pipelines (create only; the first when left out)"),
      postId: z.string().optional().describe("Needed for rescore"),
      count: z.number().int().min(1).max(12).optional().describe("Drafts to write (create only)"),
      focus: z.string().max(500).optional().describe("A note for Claude for this run only, like 'lean into the new feature'"),
    }),
    run: (a, api) => api("POST", "/api/runs", { kind: a.kind, projectId: a.project, pipelineId: a.pipeline, postId: a.postId, count: a.count, focus: a.focus }),
  },
  {
    name: "retry_run",
    title: "Retry a run",
    description: "Runs a failed or empty run again with the same settings, plus an optional note for Claude. For a run in several sessions, leg retries just that leg (and Postline's checks right before it) in the same run, keeping the drafts earlier legs made; get_run shows the legs.",
    input: z.object({ runId: z.string().min(1), note: z.string().max(500).optional(), leg: z.number().int().min(1).max(20).optional().describe("Retry from this leg of the run only") }),
    run: (a, api) => api("POST", `/api/runs/${enc(String(a.runId))}/retry`, { note: a.note, leg: a.leg }),
  },
  {
    name: "list_runs",
    title: "List runs",
    description: "Recent runs, newest first, with status, summary and error.",
    input: z.object({ project: project.optional() }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/runs${qs({ project: a.project })}`),
  },
  {
    name: "get_run",
    title: "Get run",
    description: "One run with its log (what Claude did, step by step) and the posts it made.",
    input: z.object({ runId: z.string().min(1) }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/runs/${enc(String(a.runId))}`),
  },

  // Posts
  {
    name: "list_posts",
    title: "List posts",
    description: `Posts, filtered and paged. Stages: ${STAGES.join(", ")}. "review" is what waits for the owner. Each has an output: post, or a script, clips or reel a recipe made (those stay in Postline once approved).`,
    input: z.object({
      project: project.optional(),
      stage: z.array(z.enum(STAGES)).optional(),
      output: z.array(z.enum(OUTPUTS)).optional().describe("Only these kinds, like [\"script\"] for scripts to film"),
      q: z.string().max(200).optional().describe("Search text"),
      page: z.number().int().min(1).optional(),
      pageSize: z.union([z.literal(10), z.literal(25), z.literal(50)]).optional(),
    }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/posts${qs({ project: a.project, stage: (a.stage as string[] | undefined)?.join(","), output: (a.output as string[] | undefined)?.join(","), q: a.q, page: a.page, pageSize: a.pageSize })}`),
  },
  {
    name: "get_post",
    title: "Get post",
    description: "One post with its research, score breakdown, review note, stage history, files, needsMedia (true when an image, video or carousel post has no file, so it won't be sent) and, once it is posted, every metrics read from the scheduler.",
    input: z.object({ postId: z.string().min(1) }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/posts/${enc(String(a.postId))}`),
  },
  {
    name: "create_post",
    title: "Create post",
    description:
      "Adds a post you or the owner wrote (a hand-written draft, say), instead of a run writing it. It lands at draft (default) or review, never further: the owner approves in the app, and only approved posts go to the scheduler. The body is capped at the account's platform limit. Postline runs its free checks (guardrails it can check, slop) and returns them as checks. mediaUrls are public https files (image or video) added like add_media; any that fail come back in mediaErrors, and the post shows \"Needs media\" until it has one.",
    input: z.object({
      projectId: project,
      accountId: z.string().min(1).describe("One of the project's accounts (see list_accounts)"),
      format: z.enum(FORMATS),
      body: z.string().min(1).max(10_000).describe("The text that gets posted"),
      hook: z.string().max(300).optional().describe("Short label for the post; the body's first line when left out"),
      thread: z.array(z.string().max(1000)).max(25).optional().describe("Later parts, for a thread"),
      altText: z.string().max(1000).optional(),
      notes: z.string().max(2000).optional().describe("Why or where it came from, shown in the post's research notes"),
      sources: z.array(z.object({ title: z.string().max(200), url: z.url().max(2000) })).max(10).optional(),
      mediaUrls: z.array(z.url().max(2000)).max(10).optional().describe("Public https addresses of images or videos to attach"),
      stage: z.enum(["draft", "review"]).optional().describe("review puts it straight in front of the owner; default draft"),
      output: z.enum(OUTPUTS).optional().describe("script for a script to film (format video): reviewed like a post, never sent to the scheduler. Default post"),
    }),
    run: (a, api) => api("POST", "/api/posts", a),
  },
  {
    name: "edit_post",
    title: "Edit post",
    description: `Edits a post's text or account. Not for posts already in the scheduler. Formats: ${FORMATS.join(", ")}.`,
    input: z.object({
      postId: z.string().min(1),
      version,
      hook: z.string().max(300).optional(),
      body: z.string().max(5000).optional(),
      thread: z.array(z.string().max(1000)).max(25).optional(),
      altText: z.string().max(1000).nullable().optional(),
      accountId: z.string().nullable().optional(),
    }),
    run: ({ postId, ...rest }, api) => api("PATCH", `/api/posts/${enc(String(postId))}`, rest),
  },
  {
    name: "move_post",
    title: "Move post",
    description:
      "Moves a post between stages: scored to review (send to the owner), review to draft (send back, needs a note), any stage before the scheduler to archived (reject), archived back (restore). Approving and scheduling are the owner's, in the app; asking for them is refused.",
    input: z.object({ postId: z.string().min(1), version, to: z.enum(["review", "draft", "archived", "research", "scored"]), note: z.string().max(1000).optional() }),
    run: ({ postId, ...rest }, api) => api("POST", `/api/posts/${enc(String(postId))}/transition`, rest),
  },
  {
    name: "request_changes",
    title: "Request changes",
    description:
      "Sends a post in review back to draft with a note saying what to change (the app's Request changes button). The next run rewrites it first, addressing the note, and it returns to review. Use when the owner says a post needs work.",
    input: z.object({ postId: z.string().min(1), version, note: z.string().min(1).max(1000).describe("What should change, in the owner's words") }),
    run: ({ postId, version: v, note }, api) => api("POST", `/api/posts/${enc(String(postId))}/transition`, { version: v, to: "draft", note }),
  },

  // Notes: the owner's raw material
  {
    name: "list_media",
    title: "Post files",
    description: "The images and videos on a post, with their addresses (public_url) and sizes.",
    input: z.object({ postId: z.string().min(1) }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/posts/${enc(String(a.postId))}/media`),
  },
  {
    name: "add_media",
    title: "Add image or video",
    description:
      "Stores an image or video on a post (not one already in the scheduler), from a public https url, or base64 data with its mime (up to 10 MB inline). PNG, JPEG, WebP, GIF, MP4, MOV, WebM; images up to 20 MB, videos up to 95 MB. Refused with media_limit when it would pass the storage limit the owner set (see get_media_usage).",
    input: z.object({
      postId: z.string().min(1),
      url: z.url().max(2000).optional().describe("A public https address of the file"),
      data: z.string().optional().describe("The file as base64, instead of url"),
      mime: z.string().max(40).optional().describe("Needed with data, for example image/png"),
      width: z.number().int().positive().optional(),
      height: z.number().int().positive().optional(),
      durationS: z.number().positive().optional().describe("Video length in seconds"),
    }),
    run: ({ postId, ...rest }, api) => {
      if (!rest.url && !rest.data) throw new ToolError("Give url, or data with mime");
      return api("POST", `/api/posts/${enc(String(postId))}/media`, rest);
    },
  },
  {
    name: "delete_media",
    title: "Remove file",
    description: "Removes an image or video from a post and deletes the file. Can't be undone. Not for posts already in the scheduler.",
    input: z.object({ mediaId: z.string().min(1) }),
    destructive: true,
    run: (a, api) => api("DELETE", `/api/media/${enc(String(a.mediaId))}`),
  },
  {
    name: "get_media_usage",
    title: "Media storage use",
    description: "How much media storage and how many uploads and reads this month are used, against the limit the owner set (a share of R2's free tier). Uploads are refused at the limit.",
    input: z.object({}),
    readOnly: true,
    run: (_a, api) => api("GET", "/api/media/usage"),
  },
  {
    name: "list_notes",
    title: "List notes",
    description: "The owner's notes for a project: things they did, saw or think, which a 'From your notes' step turns into posts. status new = not used by a draft yet.",
    input: z.object({
      project: projectOrAll,
      status: z.enum(["new", "used", "archived", "all"]).optional(),
      q: z.string().max(200).optional().describe("Search text"),
      page: z.number().int().min(1).optional(),
      pageSize: z.union([z.literal(10), z.literal(25), z.literal(50)]).optional(),
    }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/notes${qs({ project: a.project ?? "all", status: a.status, q: a.q, page: a.page, pageSize: a.pageSize })}`),
  },
  {
    name: "add_note",
    title: "Add note",
    description: "Saves something the owner did, saw or thinks (and an optional link) as raw material for the project's next posts. Use the owner's own words; don't invent experiences for them.",
    input: z.object({ project, body: z.string().min(1).max(2000), url: z.string().url().max(2000).optional() }),
    run: (a, api) => api("POST", "/api/notes", { project: a.project, body: a.body, url: a.url }),
  },
  {
    name: "capture_idea",
    title: "Capture idea",
    description:
      "Saves a quick idea into the project's Ideas (the same inbox as notes), like the app's capture button: the owner's words, a link (a reel, a video, an article) or both. A link is read later by the runner on the owner's computer (transcript, length, views vs the account's usual). Without project it goes to the first project. Use the owner's own words.",
    input: z.object({
      project: z.string().max(80).optional(),
      text: z.string().max(2000).optional().describe("The idea in the owner's words"),
      url: z.string().url().max(2000).optional().describe("A link to keep with it"),
    }),
    run: (a, api) => api("POST", "/api/capture", { project: a.project, text: a.text, url: a.url, source: "agent" }),
  },
  {
    name: "update_note",
    title: "Update note",
    description: "Edits a note, archives it (runs stop using it), or puts a used note back as new.",
    input: z.object({ noteId: z.string().min(1), body: z.string().min(1).max(2000).optional(), archived: z.boolean().optional(), used: z.boolean().optional() }),
    run: ({ noteId, ...rest }, api) => api("PATCH", `/api/notes/${enc(String(noteId))}`, rest),
  },
  {
    name: "delete_note",
    title: "Delete note",
    description: "Deletes a note for good.",
    input: z.object({ noteId: z.string().min(1) }),
    destructive: true,
    run: (a, api) => api("DELETE", `/api/notes/${enc(String(a.noteId))}`),
  },

  // Library: the owner's own photos and videos, catalogued by the runner on their computer. Files stay there.
  {
    name: "get_library",
    title: "Library overview",
    description:
      "What the owner's library holds: counts of videos and photos, how many are to look at, approved or never use, the folders (b-roll groups) with counts, the folders on the owner's computer that the runner scans with their scan state, and whether the runner is online.",
    input: z.object({}),
    readOnly: true,
    run: (_a, api) => api("GET", "/api/library/overview"),
  },
  {
    name: "search_library",
    title: "Search library",
    description:
      'Finds the owner\'s own clips and photos by words (every word must match the name, description, tags, folder or spoken words), kind, folder, tag or status. Approved first, then newest. For "3 calm sunset clips" use q "sunset calm" and kind video. Returns ids, names, descriptions, tags, length in seconds; the files stay on the owner\'s computer.',
    input: z.object({
      q: z.string().max(200).optional().describe("Words to find, like \"sunset beach\""),
      kind: z.enum(["video", "photo"]).optional(),
      folder: z.string().max(60).optional().describe("A folder name from get_library"),
      tag: z.string().max(40).optional(),
      status: z.enum(["review", "approved", "never", "all", "usable"]).optional().describe("usable = everything except never use. Default all"),
      page: z.number().int().min(1).optional(),
      pageSize: z.union([z.literal(10), z.literal(25), z.literal(50)]).optional(),
    }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/library${qs({ q: a.q, kind: a.kind, folder: a.folder, tag: a.tag, status: a.status, page: a.page, pageSize: a.pageSize })}`),
  },
  {
    name: "get_library_item",
    title: "Library item",
    description: "One clip or photo: description, tags, folder, length, what is said in it (transcript and timed moments), the file's path on the owner's computer, a duplicate if any, and the post that used it.",
    input: z.object({ itemId: z.string().min(1) }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/library/${enc(String(a.itemId))}`),
  },
  {
    name: "update_library_item",
    title: "Update library item",
    description: "Approves a clip or photo for posts (status approved), marks it never use (recipes skip it), or changes its name, description, tags or folder.",
    input: z.object({
      itemId: z.string().min(1),
      status: z.enum(["review", "approved", "never"]).optional(),
      name: z.string().min(1).max(120).optional(),
      description: z.string().max(600).optional(),
      tags: z.array(z.string().max(40)).max(12).optional(),
      folder: z.string().max(60).nullable().optional(),
    }),
    run: ({ itemId, ...rest }, api) => api("PATCH", `/api/library/${enc(String(itemId))}`, rest),
  },
  {
    name: "scan_library_folder",
    title: "Scan library folder",
    description: "Asks the runner on the owner's computer to scan one of the library's folders again (ids from get_library). Only new or changed files get described. Adding a new folder is the owner's, in the app.",
    input: z.object({ rootId: z.string().min(1) }),
    run: (a, api) => api("POST", `/api/library/roots/${enc(String(a.rootId))}/scan`),
  },

  // Skills
  {
    name: "list_skills",
    title: "List skills",
    description: "Skills a pipeline step can follow (cfg.skillIds on any Claude step, at most 5 per step): Postline's built-in content skills (hooks, principles, grader, repurpose, short-video, cta) and the owner's own. Each has an id, name, when to use it, and its text.",
    input: z.object({ q: z.string().max(100).optional() }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/skills${qs({ q: a.q })}`),
  },
  {
    name: "get_skill",
    title: "Get skill",
    description: "One skill with its full text.",
    input: z.object({ skillId: z.string().min(1) }),
    readOnly: true,
    run: (a, api) => api("GET", `/api/skills/${enc(String(a.skillId))}`),
  },
  {
    name: "add_skill",
    title: "Add skill",
    description: "Adds the owner's own skill from SKILL.md text (text), a link to a SKILL.md (url; GitHub page links work), or fields (name, description, body). Name and description come from the file's front matter unless given. preview: true parses without saving. Then put its id in a step's cfg.skillIds and save the pipeline.",
    input: z.object({
      text: z.string().max(48000).optional(),
      url: z.string().url().max(2000).optional(),
      name: z.string().max(60).optional(),
      description: z.string().max(200).optional(),
      body: z.string().max(12000).optional(),
      preview: z.boolean().optional(),
    }),
    run: (a, api) => api("POST", "/api/skills", a),
  },
  {
    name: "update_skill",
    title: "Update skill",
    description: "Edits one of the owner's skills (built-in ones can't change). Runs started afterwards use the new text.",
    input: z.object({ skillId: z.string().min(1), name: z.string().max(60).optional(), description: z.string().max(200).optional(), body: z.string().max(12000).optional() }),
    run: ({ skillId, ...rest }, api) => api("PATCH", `/api/skills/${enc(String(skillId))}`, rest),
  },
  {
    name: "delete_skill",
    title: "Delete skill",
    description: "Deletes one of the owner's skills. Refused while a pipeline step still uses it; the error names the steps.",
    input: z.object({ skillId: z.string().min(1) }),
    destructive: true,
    run: (a, api) => api("DELETE", `/api/skills/${enc(String(a.skillId))}`),
  },

  // Settings
  {
    name: "get_settings",
    title: "Get settings",
    description: "Which scheduler and AI engine the workspace uses and whether their keys are set (keys are never returned).",
    input: z.object({}),
    readOnly: true,
    run: (_a, api) => api("GET", "/api/settings"),
  },
  {
    name: "set_ai_engine",
    title: "Choose AI engine",
    description: "Picks who does the research and drafting: anthropic (API key), routines (claude.ai routines) or local (Claude Code on the owner's computer), and optionally the model. offlineFallback (local only): when the computer has been offline for a day, scheduled runs fire the create routine instead of being skipped; needs the create routine set up. Keys are set by the owner in the app.",
    input: z.object({ engine: z.enum(["anthropic", "routines", "local"]), model: z.string().max(80).optional(), offlineFallback: z.boolean().optional() }),
    run: (a, api) => api("PUT", "/api/settings/ai", a),
  },
];

export const TOOL_BY_NAME = new Map(TOOLS.map((t) => [t.name, t]));

export function toolList() {
  return TOOLS.map((t) => ({
    name: t.name,
    title: t.title,
    description: t.description,
    inputSchema: z.toJSONSchema(t.input, { io: "input", unrepresentable: "any" }),
    annotations: { title: t.title, readOnlyHint: !!t.readOnly, destructiveHint: !!t.destructive, idempotentHint: !!t.readOnly, openWorldHint: false },
  }));
}
