import { useState } from "react";
import { OUTPUT_INFO, PRE_SCHEDULER } from "@postline/shared";
import { Button, Drawer, Field, FoldRow, IconButton, Icon, Menu, NeedsMedia, PLATFORM_LIMITS, PlatformPreview, postText, RuleCheck, ScoreBreakdown, ScriptPreview, Select, SlopFlags, SkLines, StageLabel, TextArea, TextField, toast, type MenuItem } from "../components/ui";
import { ApiError } from "../lib/api";
import { fmtDayTime } from "../lib/format";
import { useOverlayParam, useProject } from "../lib/project";
import { useAccounts, useEditPost, usePost, useStartRun, useTransition } from "../lib/queries";
import { parseResearch, parseScore, ruleCheckOf } from "../lib/score";
import { metricsLine } from "../lib/metrics";
import { MetricsList } from "../components/MetricsList";
import { RequestChangesSheet } from "../components/RequestChangesSheet";
import "./PostDrawer.css";

const ACTOR = { me: "You", routine: "Claude", system: "Postline" } as const;

export function PostDrawer() {
  const [id, setId] = useOverlayParam("post");
  const q = usePost(id);
  const close = () => setId(null);
  return (
    <Drawer open={!!id} onClose={close} title={q.data ? OUTPUT_INFO[q.data.post.output ?? "post"].one : "Post"} headerExtra={q.data && <StageLabel stage={q.data.post.stage} />}>
      {q.isLoading && <SkLines n={8} h={18} />}
      {q.error && <p>{q.error.message}</p>}
      {q.data && <Editor key={`${q.data.post.id}:${q.data.post.version}`} data={q.data} onClose={close} />}
    </Drawer>
  );
}

function Editor({ data, onClose }: { data: NonNullable<ReturnType<typeof usePost>["data"]>; onClose: () => void }) {
  const { post, events } = data;
  // A script, clip picks or reel: no feed preview, no media, never sent to the scheduler.
  const isPost = (post.output ?? "post") === "post";
  const { projects } = useProject();
  const project = projects.find((p) => p.id === post.project_id);
  const accounts = useAccounts(project?.slug);
  const edit = useEditPost();
  const move = useTransition();
  const rescore = useStartRun();
  const [hook, setHook] = useState(post.hook);
  const [body, setBody] = useState(post.body);
  const [alt, setAlt] = useState(post.alt_text ?? "");
  const [accountId, setAccountId] = useState(post.account_id ?? "");

  const locked = post.stage === "scheduled" || post.stage === "posted";
  const account = accounts.data?.find((a) => a.id === accountId);
  const limit = PLATFORM_LIMITS[account?.platform ?? "x"] ?? 280;
  const [askChanges, setAskChanges] = useState(false);
  const length = postText({ hook, body }).length;
  const dirty = hook !== post.hook || body !== post.body || alt !== (post.alt_text ?? "") || accountId !== (post.account_id ?? "");
  const score = parseScore(post);
  // No score (a post written by hand): show Postline's own guardrail check instead.
  const ownCheck = score ? null : ruleCheckOf(post);
  const research = parseResearch(post);

  const save = () =>
    edit.mutate(
      { id: post.id, version: post.version, hook, body, altText: alt || null, accountId: accountId || null },
      {
        onSuccess: () => toast("Saved"),
        onError: (e) => {
          if (e instanceof ApiError && e.code === "version_conflict") {
            // Keep the text that was typed; reloading pulls the new version under it.
            toast("Changed elsewhere. Reload", { error: true, action: { label: "Reload", onClick: () => window.location.reload() } });
          } else toast(e.message, { error: true });
        },
      },
    );

  const items: MenuItem[] = [
    { label: "Score again", icon: "rescore", disabled: locked, onSelect: () => rescore.mutate({ kind: "rescore", postId: post.id }, { onSuccess: () => toast("Scoring again. The new score lands here when Claude is done"), onError: (e) => toast(e.message, { error: true }) }) },
  ];
  if (post.stage === "review") {
    items.unshift(
      { label: "Approve", icon: "check", onSelect: () => move.mutate({ post, to: "approved" }, { onSuccess: (r) => toast("Approved", { undo: () => move.mutate({ post: r.post, to: "review" }) }) }) },
      { label: "Request changes", icon: "changes", onSelect: () => setAskChanges(true) },
    );
  }
  const requestChanges = (note: string) => {
    setAskChanges(false);
    move.mutate({ post, to: "draft", note }, { onSuccess: () => { toast("Changes requested. Claude rewrites it on the next run"); onClose(); }, onError: (e) => toast(e.message, { error: true }) });
  };
  if (post.stage === "scheduled") {
    items.push({
      label: "Unschedule", icon: "back",
      onSelect: () => move.mutate({ post, to: "approved" }, { onSuccess: () => toast("Unscheduled. It's back in review"), onError: (e) => toast(e.message, { error: true }) }),
    });
  }
  if (PRE_SCHEDULER.includes(post.stage)) {
    items.push("separator", {
      label: "Reject", icon: "x", danger: true,
      onSelect: () => move.mutate({ post, to: "archived" }, { onSuccess: (r) => { toast("Rejected", { undo: () => move.mutate({ post: r.post, to: post.stage }) }); onClose(); } }),
    });
  }

  return (
    <div className="pl-pd">
      {locked && <p className="pl-pd__locked">This post is in your scheduler, so it can't be edited here.</p>}
      {!isPost && post.stage === "approved" && <p className="pl-pd__locked">{OUTPUT_INFO[post.output!].approved}</p>}
      {!locked && isPost && post.stage !== "archived" && <NeedsMedia format={post.format} mediaCount={data.media.length} />}
      <Field label="Account" htmlFor="pd-acc">
        <Select
          id="pd-acc"
          label="Account"
          value={accountId}
          onChange={setAccountId}
          options={[{ value: "", label: "No account" }, ...(accounts.data ?? []).map((a) => ({ value: a.id, label: `${a.handle} · ${a.platform === "x" ? "X" : a.platform}` }))]}
        />
      </Field>
      <TextField label="Hook" value={hook} onChange={setHook} />
      <Field label="Body" count={length} max={limit} htmlFor="pd-body">
        <TextArea id="pd-body" rows={7} value={body} onChange={setBody} />
      </Field>
      <SlopFlags text={[hook, body].join("\n")} />
      {post.format !== "text" && post.format !== "thread" && <TextField label="Alt text" multiline rows={2} value={alt} onChange={setAlt} max={1000} />}
      {post.review_note && <p className="pl-pd__locked">Your note: {post.review_note}</p>}
      <div className="pl-pd__folds">
        {!isPost ? (
          <FoldRow label="Preview" value={OUTPUT_INFO[post.output!].one} defaultOpen>
            <ScriptPreview compact output={post.output!} hook={hook} body={body} shots={parseResearch(post).notes} />
          </FoldRow>
        ) : <FoldRow label="Preview" value={account ? `${account.handle} · ${account.platform === "x" ? "X" : account.platform}` : "No account"}>
          <PlatformPreview
            compact
            post={{ ...post, hook, body, alt_text: alt || null }}
            name={project?.name ?? ""}
            handle={account?.handle ?? ""}
            platform={account?.platform}
            media={data.media}
          />
        </FoldRow>}
        {post.stage === "posted" && (
          <FoldRow label="Results" value={metricsLine(data.metrics?.at(-1))} defaultOpen>
            <MetricsList captures={data.metrics ?? []} />
          </FoldRow>
        )}
        {ownCheck && (
          <FoldRow label="Guardrails" value={ownCheck.passed ? "Pass" : `${ownCheck.failures.length} to fix`} defaultOpen={!ownCheck.passed}>
            <RuleCheck check={ownCheck} />
          </FoldRow>
        )}
        {score && (
          <FoldRow label="Score" value={`${score.total} of 100`}>
            <div style={{ display: "grid", gap: 16 }}><RuleCheck check={score.ruleCheck} /><ScoreBreakdown score={score} /></div>
          </FoldRow>
        )}
        {!!data.notes?.length && (
          <FoldRow label="Built on your notes" value={data.notes.length} defaultOpen>
            <div className="pl-history">
              {data.notes.map((n) => (
                <p key={n.id}>
                  {n.body}
                  {n.url && <> <a href={n.url} target="_blank" rel="noreferrer noopener"><Icon name="external" size={14} /> Link</a></>}
                </p>
              ))}
            </div>
          </FoldRow>
        )}
        {!!data.clips?.length && (
          <FoldRow label="Uses your footage" value={data.clips.length}>
            <div className="pl-history">
              {data.clips.map((c) => <p key={c.id}><Icon name={c.kind === "video" ? "film" : "image"} size={14} /> {c.name}</p>)}
            </div>
          </FoldRow>
        )}
        <FoldRow label="Research" value={research.sources.length ? `${research.sources.length} sources` : "None"}>
          <div className="pl-history">
            {research.angle && <p>{research.angle}</p>}
            {research.notes && <p>{research.notes}</p>}
            {research.sources.map((s) => <a key={s.url} href={s.url} target="_blank" rel="noreferrer noopener"><Icon name="external" size={14} /> {s.title}</a>)}
          </div>
        </FoldRow>
        <FoldRow label="History" value={events.length}>
          <div className="pl-history">
            {events.map((e) => (
              <div key={e.id}>
                <time dateTime={e.at}>{fmtDayTime(e.at)}</time>
                <span>{ACTOR[e.actor]}: {e.from_stage ? `${e.from_stage} to ${e.to_stage}` : `created as ${e.to_stage}`}{e.note && <em>{e.note}</em>}</span>
              </div>
            ))}
          </div>
        </FoldRow>
      </div>
      <div className="pl-pd__top">
        <Button variant="primary" disabled={!dirty || locked || edit.isPending} onClick={save}>{edit.isPending ? "Saving" : "Save"}</Button>
        <Menu items={items} trigger={<IconButton icon="more" label="More actions" />} />
      </div>
      <RequestChangesSheet open={askChanges} onClose={() => setAskChanges(false)} onConfirm={requestChanges} />
    </div>
  );
}
