import { computeScore, passesThreshold, type ScoreInput, type ScoreResult } from "@postline/shared";
import { getPost, setScore, transition, type PostRow } from "../db/posts";
import { projectBy } from "../db/projects";
import { ApiError, notFound } from "./errors";

/**
 * Stores a score from whoever drafted the post (a routine or the AI engine).
 * draft -> scored, then scored -> review when it passes the project's bar.
 * A post already in scored or review is rescored in place.
 */
export async function applyScore(db: D1Database, ws: string, postId: string, input: ScoreInput): Promise<{ post: PostRow; score: ScoreResult; promoted: boolean }> {
  const post = await getPost(db, ws, postId);
  if (!post) throw notFound("Post");
  const project = await projectBy(db, ws, post.project_id);
  const score = computeScore(input);
  const set = { score: score.total, score_json: JSON.stringify(score) };

  let updated: PostRow;
  if (post.stage === "draft") {
    updated = await transition(db, { workspaceId: ws, postId, to: "scored", actor: "routine", set });
  } else if (post.stage === "scored" || post.stage === "review") {
    updated = await setScore(db, ws, post, set.score, set.score_json);
  } else {
    throw new ApiError(409, "invalid_transition", `Cannot score a post in ${post.stage}`);
  }

  let promoted = false;
  if (updated.stage === "scored" && passesThreshold(score, project.score_threshold)) {
    updated = await transition(db, { workspaceId: ws, postId, to: "review", actor: "system", note: `Score ${score.total} >= ${project.score_threshold}` });
    promoted = true;
  }
  return { post: updated, score, promoted };
}
