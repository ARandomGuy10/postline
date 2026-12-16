import { useMemo, useState } from "react";
import { useNavigate } from "react-router";
import { OUTPUT_INFO, type Stage } from "@postline/shared";
import { Button, EmptyState, FoldRow, Icon, NeedsMedia, PlatformPreview, ProgressBar, RuleCheck, ScoreBreakdown, ScriptPreview, Sk, SlopFlags, SkLines, toast } from "../components/ui";
import { RequestChangesSheet } from "../components/RequestChangesSheet";
import type { Post } from "../lib/api";
import { fmtDay, plural } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useAccounts, useEditPost, usePost, usePosts, useToday, useTransition } from "../lib/queries";
import { usePhone } from "../lib/phone";
import { QuickChangeSheet, type QuickChange } from "../components/phone/QuickChangeSheet";
import { parseResearch, parseScore, ruleCheckOf, verdict, weakestPart } from "../lib/score";
import { useShortcuts } from "../lib/shortcuts";
import "./Review.css";

/** True for a post headed to a feed; false for a script, clip picks or reel, which stay in Postline. */
const isPost = (p: Post) => (p.output ?? "post") === "post";

type Tally = { approved: number; changes: number; rejected: number };

/** Review as a focused session: no navigation, one post at a time, ends with "you're covered until". */
export function Review() {
  const { slug, projects } = useProject();
  const nav = useNavigate();
  const queue = usePosts({ project: slug === "all" ? undefined : slug, stage: "review", pageSize: 50 });
  const accounts = useAccounts(slug);
  const today = useToday(slug);
  const move = useTransition();
  const [, openPost] = useOverlayParam("post");
  const [, openRun] = useOverlayParam("run");
  const [index, setIndex] = useState(0);
  const [tally, setTally] = useState<Tally>({ approved: 0, changes: 0, rejected: 0 });
  const [changesFor, setChangesFor] = useState<Post | null>(null);
  const phone = usePhone();
  const edit = useEditPost();

  // Posts leave the list as soon as they're acted on, so the current index points at the next one.
  const posts = useMemo(() => (queue.data?.posts ?? []).filter((p) => p.stage === "review"), [queue.data]);
  const total = posts.length + tally.approved + tally.changes + tally.rejected;
  const post = posts[Math.min(index, posts.length - 1)] ?? null;
  const detail = usePost(post?.id ?? null);
  const project = projects.find((p) => p.id === post?.project_id);
  const account = accounts.data?.find((a) => a.id === post?.account_id);
  const leave = () => nav(`/p/${slug}/home`);

  const act = async (p: Post, to: Stage, label: string, key: keyof Tally, undoTo: Stage | null, n?: string) => {
    setTally((t) => ({ ...t, [key]: t[key] + 1 }));
    try {
      const res = await move.mutateAsync({ post: p, to, note: n });
      toast(label, {
        undo: undoTo
          ? () => {
              setTally((t) => ({ ...t, [key]: t[key] - 1 }));
              move.mutate({ post: res.post, to: undoTo });
            }
          : undefined,
      });
    } catch (e) {
      setTally((t) => ({ ...t, [key]: t[key] - 1 }));
      toast((e as Error).message, { error: true });
    }
  };
  // A script (or clip picks, a reel) stays in Postline once approved: say where it went.
  const approve = () => post && act(post, "approved", isPost(post) ? "Approved" : `Approved. ${OUTPUT_INFO[post.output!].approved.split(".")[0]}`, "approved", "review");
  const reject = () => post && act(post, "archived", "Rejected", "rejected", "review");
  const confirmChanges = (note: string) => {
    if (changesFor) void act(changesFor, "draft", "Changes requested. Claude rewrites it on the next run", "changes", null, note);
    setChangesFor(null);
  };

  // Phone: Skip moves to the next post and leaves this one waiting; it comes round again at the end.
  const skip = () => setIndex((i) => (posts.length ? (Math.min(i, posts.length - 1) + 1) % posts.length : 0));
  // Phone quick change: save edited words, and/or send it back to Claude with a note.
  const quickChange = async (c: QuickChange) => {
    const p = changesFor;
    setChangesFor(null);
    if (!p) return;
    let current = p;
    if (c.hook !== undefined || c.body !== undefined) {
      try {
        current = (await edit.mutateAsync({ id: p.id, version: p.version, hook: c.hook, body: c.body })).post;
        if (!c.note) toast("Saved");
      } catch (e) {
        toast((e as Error).message, { error: true });
        return;
      }
    }
    if (c.note) void act(current, "draft", "Sent to Claude. It rewrites it on the next run", "changes", null, c.note);
  };
  const rejectFromSheet = () => {
    const p = changesFor;
    setChangesFor(null);
    if (p) void act(p, "archived", "Rejected", "rejected", "review");
  };

  useShortcuts(
    {
      a: approve,
      x: reject,
      e: () => post && openPost(post.id),
      r: () => post && setChangesFor(post),
      j: () => setIndex((i) => Math.min(i + 1, posts.length - 1)),
      k: () => setIndex((i) => Math.max(i - 1, 0)),
      Escape: leave,
    },
    !!post && !changesFor,
  );

  const done = tally.approved + tally.changes + tally.rejected;
  const bar = (
    <div className="pl-sess__bar">
      <span className="pl-sess__title">Review{post && <span className="pl-sess__count">{done + 1} of {total}</span>}</span>
      <ProgressBar value={total ? done / total : 0} label="Session progress" />
      <Button variant="ghost" kbd="Esc" onClick={leave}>Leave</Button>
    </div>
  );

  if (queue.isLoading) {
    return (
      <div className="pl-sess">
        {bar}
        <div className="pl-review-stage"><Sk h={420} r={14} style={{ maxWidth: 520, justifySelf: "center" }} /><SkLines n={5} /></div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="pl-sess">
        {bar}
        {done > 0 ? (
          <div className="pl-done">
            <h1>{today.data?.coveredUntil ? `You're covered until ${fmtDay(today.data.coveredUntil)}` : "All done"}</h1>
            <div className="pl-tally">
              <div><b>{tally.approved}</b><span>Approved</span></div>
              <div><b>{tally.changes}</b><span>Changes requested</span></div>
              <div><b>{tally.rejected}</b><span>Rejected</span></div>
            </div>
            <Button variant="primary" onClick={leave}>Back to today</Button>
          </div>
        ) : (
          <div className="pl-done">
            <EmptyState title="Nothing to review" action={<Button variant="primary" icon="studio" onClick={() => openRun("1")}>Run research</Button>}>
              New drafts land here once the critic has scored them above your bar.
            </EmptyState>
          </div>
        )}
      </div>
    );
  }

  const score = parseScore(post);
  const research = parseResearch(post);
  const tip = score ? weakestPart(score) : null;
  const threshold = project?.score_threshold ?? 70;
  const left = posts.length;

  return (
    <div className="pl-sess">
      {bar}
      <div className="pl-review-stage">
        {isPost(post) ? (
          <PlatformPreview
            key={post.id}
            post={post}
            name={project?.name ?? ""}
            handle={account?.handle ?? ""}
            platform={account?.platform}
            media={detail.data?.media}
          />
        ) : (
          <ScriptPreview key={post.id} output={post.output!} hook={post.hook} body={post.body} shots={research.notes} />
        )}
        <aside className="pl-why" aria-label="Why this post">
          <div className="pl-why__score">
            <b>{post.score ?? "-"}</b>
            <span>{post.score !== null ? `${verdict(post.score, threshold)}. Your bar is ${threshold}.` : post.run_id === null ? "Written by hand, not scored" : "Not scored yet"}</span>
          </div>
          {isPost(post) && <NeedsMedia format={post.format} mediaCount={detail.data?.post.id === post.id ? detail.data.media.length : undefined} />}
          <RuleCheck check={ruleCheckOf(post)} persona={project?.rules.persona?.name} />
          <SlopFlags text={[post.body, ...(post.thread_json ? (JSON.parse(post.thread_json) as string[]) : [])].join("\n")} />
          {tip && tip.points < tip.max && (
            <p className="pl-why__tip"><b>One thing to improve</b>{tip.reason || `${tip.label} is the weakest part`}</p>
          )}
          <div>
            {score && <FoldRow label={`Why ${score.total}`} value="6 parts"><ScoreBreakdown score={score} /></FoldRow>}
            <FoldRow label="Sources" value={research.sources.length || "None"}>
              {research.sources.length > 0 && (
                <div className="pl-sources">
                  {research.sources.map((s) => (
                    <a key={s.url} href={s.url} target="_blank" rel="noreferrer noopener"><Icon name="external" size={14} />{s.title}</a>
                  ))}
                </div>
              )}
            </FoldRow>
            {/* A script's notes are its shot list, already on the paper. */}
            {isPost(post) && (research.angle || research.notes) && (
              <FoldRow label="Research notes">
                <p className="pl-notes">{[research.angle, research.notes].filter(Boolean).join("\n\n")}</p>
              </FoldRow>
            )}
          </div>
        </aside>
      </div>
      {phone ? (
        <div className="pl-abar pl-thumb">
          <Button variant="ghost" icon="skip" aria-label="Skip for now" disabled={left < 2} onClick={skip} />
          <Button icon="edit" onClick={() => setChangesFor(post)}>Change</Button>
          <Button variant="primary" icon="check" onClick={approve}>Approve</Button>
        </div>
      ) : (
        <div className="pl-abar">
          <Button variant="primary" icon="check" kbd="A" onClick={approve}>Approve</Button>
          <Button icon="edit" kbd="E" aria-label="Edit" onClick={() => openPost(post.id)}>Edit</Button>
          <Button icon="changes" kbd="R" aria-label="Request changes" onClick={() => setChangesFor(post)}>Request changes</Button>
          <Button variant="ghost" icon="x" kbd="X" aria-label="Reject" onClick={reject}>Reject</Button>
          {today.data?.ifApproved && isPost(post) && (
            <span className="pl-abar__effect">{plural(left, "post")} left. Approving all covers you until <b>{fmtDay(today.data.ifApproved)}</b></span>
          )}
        </div>
      )}
      {phone ? (
        <QuickChangeSheet post={changesFor} onClose={() => setChangesFor(null)} onSave={(c) => void quickChange(c)} onReject={rejectFromSheet} onFullEdit={() => { const p = changesFor; setChangesFor(null); if (p) openPost(p.id); }} />
      ) : (
        <RequestChangesSheet open={!!changesFor} onClose={() => setChangesFor(null)} onConfirm={confirmChanges} />
      )}
    </div>
  );
}
