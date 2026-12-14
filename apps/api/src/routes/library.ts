import { Hono } from "hono";
import { z } from "zod";
import { LIBRARY_KINDS, LIBRARY_ROOTS_MAX, LIBRARY_STATUSES, libraryFilePath, libraryItemInputSchema, libraryItemPatchSchema, libraryRootPathSchema, readParts, RUNNER_SETUP_COMMAND, runnerInventorySchema } from "@postline/shared";
import type { AppEnv } from "../env";
import { ownerOnly, requireActor } from "../auth/access";
import {
  addRoot, claimScan, countRoots, deleteItem, getItem, getRoot, knownKeys, libraryOverview, libraryThumb, listItems, listRoots, queueScan, removeRoot, reportScan, updateItem, upsertItems,
  type LibraryItemDetail, type LibraryItemRow,
} from "../db/library";
import { getSetting } from "../db/settings";
import { K } from "../lib/config";
import { ApiError, notFound } from "../lib/errors";
import { parse, plain } from "../lib/text";
import { runnerAway, RUNNER_WAIT_MS } from "../lib/runner-health";

// The library: a catalogue of the owner's own photos and videos, made by the
// runner on their computer. /api is for the owner and their agents (search,
// look, approve, add a folder); /agent is for the runner (claim a scan, report
// what it found) and for runs (search). Only text and small thumbnails are
// stored here; the files stay on the owner's computer.

const tagsOf = (json: string): string[] => {
  try {
    const v = JSON.parse(json) as unknown;
    return Array.isArray(v) ? v.filter((t): t is string => typeof t === "string") : [];
  } catch {
    return [];
  }
};

/** A row as the API shows it: tags as a list, no raw JSON. */
export function present({ tags_json, ...r }: LibraryItemRow) {
  return { ...r, tags: tagsOf(tags_json) };
}
function presentDetail(d: LibraryItemDetail) {
  const { moments_json, root_path, ...rest } = d;
  return { ...present(rest), transcript: d.transcript, moments: moments_json ? (JSON.parse(moments_json) as unknown[]) : [], file: libraryFilePath(root_path, d.path) };
}

const listQuery = z.object({
  q: z.string().trim().max(200).optional(),
  status: z.enum([...LIBRARY_STATUSES, "all", "usable"]).default("all"),
  kind: z.enum(LIBRARY_KINDS).optional(),
  folder: z.string().trim().max(60).optional(),
  tag: z.string().trim().max(40).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().pipe(z.union([z.literal(10), z.literal(25), z.literal(50)])).default(25),
});

export const libraryApi = new Hono<AppEnv>();
libraryApi.use("/library/*", requireActor("me", "agent"));
libraryApi.use("/library", requireActor("me", "agent"));

libraryApi.get("/library", async (c) => {
  const q = parse(listQuery, c.req.query());
  const { items, total } = await listItems(c.env.DB, c.get("workspaceId"), q);
  return c.json({ items: items.map(present), total, page: q.page, pageSize: q.pageSize });
});

// Counts, folders, the scanned folders and whether the runner is around to scan them.
libraryApi.get("/library/overview", async (c) => {
  const ws = c.get("workspaceId");
  const [overview, roots, seen, inventory] = await Promise.all([libraryOverview(c.env.DB, ws), listRoots(c.env.DB, ws), getSetting(c.env.DB, ws, K.localSeen), getSetting(c.env.DB, ws, K.localInventory)]);
  // Which programs the runner has (runner/setup.mjs installs them), so the Library can say ffmpeg is missing before a scan fails.
  const tools = runnerInventorySchema.shape.tools.safeParse(inventory ? (JSON.parse(inventory) as { tools?: unknown }).tools : undefined);
  return c.json({ ...overview, roots, runner: { lastSeen: seen, online: !runnerAway(seen, Date.now(), RUNNER_WAIT_MS), tools: (tools.success && tools.data) || null, setup: RUNNER_SETUP_COMMAND } });
});

libraryApi.post("/library/roots", ownerOnly, async (c) => {
  const body = parse(z.object({ path: libraryRootPathSchema }), await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  const exists = (await listRoots(c.env.DB, ws)).some((r) => r.path === body.path);
  if (!exists && (await countRoots(c.env.DB, ws)) >= LIBRARY_ROOTS_MAX) throw new ApiError(400, "too_many", `Up to ${LIBRARY_ROOTS_MAX} folders. Remove one first`);
  return c.json({ root: await addRoot(c.env.DB, ws, body.path) }, exists ? 200 : 201);
});

// Scan a folder again: only files that are new or changed get described.
libraryApi.post("/library/roots/:id/scan", async (c) => {
  const ws = c.get("workspaceId");
  if (!(await queueScan(c.env.DB, ws, c.req.param("id")))) throw notFound("Folder");
  return c.json({ root: await getRoot(c.env.DB, ws, c.req.param("id")) });
});

libraryApi.delete("/library/roots/:id", ownerOnly, async (c) => {
  if (!(await removeRoot(c.env.DB, c.get("workspaceId"), c.req.param("id")))) throw notFound("Folder");
  return c.json({ ok: true });
});

libraryApi.get("/library/:id", async (c) => {
  const item = await getItem(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  if (!item) throw notFound("Library item");
  const dup = item.duplicate_of ? await getItem(c.env.DB, c.get("workspaceId"), item.duplicate_of) : null;
  return c.json({ item: { ...presentDetail(item), duplicate: dup ? { id: dup.id, name: dup.name } : null } });
});

libraryApi.get("/library/:id/thumb", async (c) => {
  const data = await libraryThumb(c.env.DB, c.get("workspaceId"), c.req.param("id"));
  const m = data?.match(/^data:(image\/jpeg);base64,(.*)$/);
  if (!m) throw notFound("Thumbnail");
  const bytes = Uint8Array.from(atob(m[2]!), (ch) => ch.charCodeAt(0));
  return c.body(bytes, 200, { "Content-Type": m[1]!, "Cache-Control": "private, max-age=86400", "X-Content-Type-Options": "nosniff" });
});

libraryApi.patch("/library/:id", async (c) => {
  const body = parse(libraryItemPatchSchema, await c.req.json().catch(() => ({})));
  const ws = c.get("workspaceId");
  if (!(await getItem(c.env.DB, ws, c.req.param("id")))) throw notFound("Library item");
  const clean = { ...body, ...(body.name !== undefined ? { name: plain(body.name) } : {}), ...(body.description !== undefined ? { description: plain(body.description) } : {}), ...(body.folder ? { folder: plain(body.folder) } : {}) };
  return c.json({ item: presentDetail((await updateItem(c.env.DB, ws, c.req.param("id"), clean))!) });
});

// Takes the item out of the catalogue. The file on the computer is untouched; a rescan adds it back.
libraryApi.delete("/library/:id", async (c) => {
  if (!(await deleteItem(c.env.DB, c.get("workspaceId"), c.req.param("id")))) throw notFound("Library item");
  return c.json({ ok: true });
});

// For the runner and runs (mounted on /agent, which checks the service token).

type AgentApp = Hono<AppEnv>;

const reportBody = z.object({
  status: z.enum(["queued", "done", "failed"]),
  filesFound: z.number().int().min(0).optional(),
  filesLeft: z.number().int().min(0).optional(),
  error: z.string().max(500).optional(),
});

/** Untrusted text from the runner (Claude wrote it): strip HTML from every string. */
function cleanInput(it: z.infer<typeof libraryItemInputSchema>) {
  return {
    ...it,
    name: plain(it.name) || it.path.split("/").pop()!.slice(0, 120),
    description: plain(it.description),
    folder: it.folder ? plain(it.folder) || undefined : undefined,
    transcript: it.transcript ? plain(it.transcript) : undefined,
    moments: it.moments?.map((m) => ({ ...m, text: plain(m.text) })),
    tags: it.tags.map(plain).filter(Boolean),
  };
}

export function libraryAgentRoutes(agent: AgentApp) {
  // The runner asks for a folder to scan when no run and no link waits. One at a time.
  agent.post("/library/scan/claim", async (c) => {
    const ws = c.get("workspaceId");
    const parts = readParts(await getSetting(c.env.DB, ws, K.parts));
    if (!parts.library) return c.json({ root: null });
    const root = await claimScan(c.env.DB, ws);
    if (!root) return c.json({ root: null });
    const { folders } = await libraryOverview(c.env.DB, ws);
    return c.json({ root, folders: folders.map((f) => f.name) });
  });

  agent.post("/library/known", async (c) => {
    const body = parse(z.object({ keys: z.array(z.string().regex(/^[a-f0-9]{16,64}$/)).max(1000) }), await c.req.json().catch(() => ({})));
    return c.json({ known: await knownKeys(c.env.DB, c.get("workspaceId"), body.keys) });
  });

  agent.put("/library/roots/:id/items", async (c) => {
    const body = parse(z.object({ items: z.array(libraryItemInputSchema).max(50) }), await c.req.json().catch(() => ({})));
    const ws = c.get("workspaceId");
    if (!(await getRoot(c.env.DB, ws, c.req.param("id")))) throw notFound("Folder");
    return c.json(await upsertItems(c.env.DB, ws, c.req.param("id"), body.items.map(cleanInput)));
  });

  agent.patch("/library/roots/:id", async (c) => {
    const body = parse(reportBody, await c.req.json().catch(() => ({})));
    if (!(await reportScan(c.env.DB, c.get("workspaceId"), c.req.param("id"), { ...body, error: body.error ? plain(body.error) : undefined }))) throw notFound("Folder");
    return c.json({ ok: true });
  });

  // Runs search the owner's library: usable items only (never "Never use"), with the file's path on the owner's computer.
  agent.get("/library", async (c) => {
    const q = parse(listQuery.extend({ status: z.enum(["usable", "approved"]).default("usable"), pageSize: z.coerce.number().int().min(1).max(50).default(20) }), c.req.query());
    const ws = c.get("workspaceId");
    const [{ items, total }, roots] = await Promise.all([listItems(c.env.DB, ws, q), listRoots(c.env.DB, ws)]);
    const rootPath = new Map(roots.map((r) => [r.id, r.path]));
    return c.json({
      items: items.map((i) => {
        const { has_thumb: _t, root_id, ...rest } = present(i);
        return { ...rest, file: libraryFilePath(rootPath.get(root_id) ?? "", i.path) };
      }),
      total,
    });
  });

  agent.get("/library/:id", async (c) => {
    const item = await getItem(c.env.DB, c.get("workspaceId"), c.req.param("id"));
    if (!item || item.status === "never") throw notFound("Library item");
    return c.json({ item: presentDetail(item) });
  });
}
