import type { Context } from "hono";
import type { AppEnv } from "../env";
import { addChatAction, type ChatActionKind, type ChatActionRow } from "../db/chat";
import { editPost, getPost, transition } from "../db/posts";
import { deleteNote, getNote } from "../db/notes";
import { projectBy, updateProject } from "../db/projects";
import { ApiError, notFound } from "./errors";
import type { Stage } from "@postline/shared";

// What a Claude chat job changed, recorded by the /api routes it called (through
// MCP, with the job's own token), so the chat can show each change as a card with
// Undo. Requests from anyone else record nothing.

/** Records an action when the request came from a chat job's token. */
export async function noteChat(
  c: Context<AppEnv>,
  a: { kind: ChatActionKind; refId: string; projectId: string | null; before?: unknown; after?: unknown },
): Promise<void> {
  const jobId = c.get("agent")?.chatJobId;
  if (!jobId) return;
  await addChatAction(c.env.DB, c.get("workspaceId"), { jobId, ...a });
}

export interface RuleChange { key: string; text: string }

/** What changed between two versions of a project's rules, in words for a card: new list items, or the new text. */
export function ruleChanges(before: Record<string, unknown>, after: Record<string, unknown>): RuleChange[] {
  const out: RuleChange[] = [];
  for (const key of Object.keys(after)) {
    const a = after[key];
    const b = before[key];
    if (JSON.stringify(a) === JSON.stringify(b)) continue;
    // A key the schema filled in with its empty default isn't a change the owner asked for.
    const empty = a === "" || a === null || (Array.isArray(a) && !a.length) || (typeof a === "object" && a !== null && !Object.keys(a).length);
    if (b === undefined && empty) continue;
    if (Array.isArray(a)) {
      const old = new Set((Array.isArray(b) ? b : []).map((x) => JSON.stringify(x)));
      const added = a.filter((x) => !old.has(JSON.stringify(x))).map((x) => (typeof x === "string" ? x : JSON.stringify(x)));
      out.push({ key, text: added.length ? added.join(", ") : "Removed some" });
    } else if (typeof a === "string") out.push({ key, text: a });
    else out.push({ key, text: "Updated" });
  }
  return out.slice(0, 6);
}

const parseJson = <T>(s: string | null): T => (s ? JSON.parse(s) : {}) as T;

/**
 * Puts back what a chat action changed, as the owner. Refuses (409) when the
 * thing changed again since, so Undo never overwrites newer work.
 */
export async function undoChatAction(db: D1Database, ws: string, a: ChatActionRow): Promise<void> {
  if (a.undone_at) throw new ApiError(409, "already_undone", "Already undone");
  const before = parseJson<Record<string, unknown>>(a.before_json);
  const after = parseJson<Record<string, unknown>>(a.after_json);
  const changed = () => new ApiError(409, "changed_since", "It changed since. Open it to change it back by hand");
  switch (a.kind) {
    case "edit": {
      const post = await getPost(db, ws, a.ref_id);
      if (!post) throw notFound("Post");
      if (post.version !== after.version) throw changed();
      if (["scheduled", "posted"].includes(post.stage)) throw new ApiError(409, "locked", "This post is already in your scheduler. Unschedule it first");
      await editPost(db, ws, post.id, post.version, {
        hook: before.hook as string | undefined,
        body: before.body as string | undefined,
        threadJson: (before.thread_json as string | null | undefined) ?? undefined,
      });
      return;
    }
    case "move": {
      const post = await getPost(db, ws, a.ref_id);
      if (!post) throw notFound("Post");
      if (post.stage !== after.stage || post.version !== after.version) throw changed();
      await transition(db, { workspaceId: ws, postId: post.id, to: before.stage as Stage, actor: "me", version: post.version, note: "Undid Claude's move" });
      return;
    }
    case "post": {
      const post = await getPost(db, ws, a.ref_id);
      if (!post) throw notFound("Post");
      if (post.stage === "archived") return;
      await transition(db, { workspaceId: ws, postId: post.id, to: "archived", actor: "me", version: post.version });
      return;
    }
    case "rule": {
      const project = await projectBy(db, ws, a.ref_id);
      if (JSON.stringify(JSON.parse(project.rules_json)) !== JSON.stringify(after.rules)) throw changed();
      await updateProject(db, ws, project.id, { rulesJson: JSON.stringify(before.rules) });
      return;
    }
    case "note": {
      if (!(await getNote(db, ws, a.ref_id))) return;
      await deleteNote(db, ws, a.ref_id);
      return;
    }
    case "run":
      throw new ApiError(400, "cant_undo", "A run can't be undone. Reject its drafts in Review");
  }
}
