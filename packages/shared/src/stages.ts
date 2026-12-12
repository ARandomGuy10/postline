// The post pipeline as a state machine. Think of it as a Java enum whose
// constants each list the states they may move to, plus who is allowed to
// make that move. The Worker's transition() is the only writer of `stage`
// and checks every move against TRANSITIONS below.

export const STAGES = [
  "research",
  "draft",
  "scored",
  "review",
  "approved",
  "scheduled",
  "posted",
  "archived",
] as const;
export type Stage = (typeof STAGES)[number];

/** me = Surya in the browser, routine = a Claude routine, system = the Worker itself (cron, auto-promote). */
export const ACTORS = ["me", "routine", "system"] as const;
export type Actor = (typeof ACTORS)[number];

/** Stages a post can be rejected (archived) from: anything not yet handed to the scheduler. */
export const PRE_SCHEDULER: readonly Stage[] = ["research", "draft", "scored", "review", "approved"];

/** Stages a routine may ever write. Approved, scheduled and posted are never reachable by a routine. */
export const ROUTINE_STAGES: readonly Stage[] = ["research", "draft", "scored"];

/**
 * Stages the owner's agents (agent tokens, MCP) may never move a post to.
 * Approving is what sends a post towards the public, so it stays a click in the app.
 * Agents act as "me" otherwise; post_events.via records which token did it.
 */
export const AGENT_FORBIDDEN: readonly Stage[] = ["approved", "scheduled", "posted"];

export interface Transition {
  from: Stage | null; // null = creating a new post
  to: Stage;
  actors: readonly Actor[];
  noteRequired?: boolean;
  label: string;
}

export const TRANSITIONS: readonly Transition[] = [
  { from: null, to: "research", actors: ["routine"], label: "Create idea" },
  { from: null, to: "draft", actors: ["routine", "me"], label: "Create draft" },
  // A post written by hand (the owner, or their agent acting as me) can go straight to review, never further.
  { from: null, to: "review", actors: ["me"], label: "Create for review" },
  { from: "research", to: "draft", actors: ["routine"], label: "Draft" },
  { from: "draft", to: "scored", actors: ["routine"], label: "Score" },
  { from: "scored", to: "review", actors: ["system", "me"], label: "Send to review" },
  { from: "review", to: "approved", actors: ["me"], label: "Approve" },
  // system: Postline's own checks (a code step after the last Claude session) failed the post; the note says what failed.
  { from: "review", to: "draft", actors: ["me", "system"], noteRequired: true, label: "Send back" },
  { from: "scored", to: "draft", actors: ["system"], noteRequired: true, label: "Failed Postline's checks" },
  { from: "approved", to: "review", actors: ["me"], label: "Undo approve" },
  { from: "approved", to: "scheduled", actors: ["system"], label: "Send to scheduler" },
  { from: "scheduled", to: "posted", actors: ["system"], label: "Mark posted" },
  // me: Unschedule (deletes from the scheduler first). system: the scheduler lost the post.
  { from: "scheduled", to: "approved", actors: ["me", "system"], label: "Unschedule" },
  ...PRE_SCHEDULER.map((from): Transition => ({ from, to: "archived", actors: ["me"], label: "Reject" })),
  // Undo reject puts the post back where it was.
  ...PRE_SCHEDULER.map((to): Transition => ({ from: "archived", to, actors: ["me"], label: "Restore" })),
];

export type TransitionCheck =
  | { ok: true; transition: Transition }
  | { ok: false; code: "invalid_transition" | "forbidden" | "note_required"; message: string };

export function checkTransition(from: Stage | null, to: Stage, actor: Actor, note?: string | null): TransitionCheck {
  if (actor === "routine" && !ROUTINE_STAGES.includes(to)) {
    return { ok: false, code: "forbidden", message: `A routine can never move a post to ${to}` };
  }
  const t = TRANSITIONS.find((x) => x.from === from && x.to === to);
  if (!t) {
    return { ok: false, code: "invalid_transition", message: `${from ?? "(new)"} to ${to} is not allowed` };
  }
  if (!t.actors.includes(actor)) {
    return { ok: false, code: "forbidden", message: `${actor} cannot move a post from ${from ?? "(new)"} to ${to}` };
  }
  if (t.noteRequired && !note?.trim()) {
    return { ok: false, code: "note_required", message: `${t.label} needs a note` };
  }
  return { ok: true, transition: t };
}

export function nextStages(from: Stage, actor: Actor): Stage[] {
  return TRANSITIONS.filter((t) => t.from === from && t.actors.includes(actor)).map((t) => t.to);
}

/** Board columns in plain words, mapped from stages. */
export const BOARD_COLUMNS = [
  { key: "ideas", label: "Ideas", stages: ["research"] },
  { key: "drafts", label: "Drafts", stages: ["draft", "scored"] },
  { key: "review", label: "Needs review", stages: ["review"] },
  { key: "queued", label: "Queued", stages: ["approved", "scheduled"] },
  { key: "posted", label: "Posted", stages: ["posted"] },
] as const satisfies readonly { key: string; label: string; stages: readonly Stage[] }[];
