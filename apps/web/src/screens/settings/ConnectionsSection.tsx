import { SchedulerForm } from "../../components/setup/SchedulerForm";
import { AiForm } from "../../components/setup/AiForm";
import { ChannelMatcher } from "../../components/setup/ChannelMatcher";
import { useEffect, useRef, useState } from "react";
import { Field, FoldRow, NumberStepper, SwitchRow, toast } from "../../components/ui";
import { api } from "../../lib/api";
import { useConfig, useSetupMutation } from "../../lib/queries";

/** Settings > Scheduler and Settings > Claude, the same forms as setup steps 4 and 5. */
export function SchedulerSection() {
  const scheduler = useConfig().data?.scheduler;
  const ready = !!scheduler?.provider && scheduler.provider !== "none" && scheduler.hasKey;
  const autoSend = useSetupMutation(api.saveAutoSend);
  return (
    <section className="pl-glasscard pl-setsec" id="scheduler" aria-labelledby="set-scheduler">
      <div className="pl-setsec__head"><h2 id="set-scheduler">Scheduler</h2></div>
      <SchedulerForm requireChange submitLabel="Save" onSaved={() => toast("Scheduler saved")} />
      {ready && (
        <SwitchRow
          title="Send approved posts automatically"
          desc={scheduler.autoSend
            ? "On. Every hour, posts you approve go to your scheduler's queue and go out at its posting times."
            : "Off. Posts you approve wait here and nothing reaches your scheduler. Turn on to send them every hour."}
          checked={scheduler.autoSend}
          onChange={(on) => autoSend.mutate(on, { onSuccess: () => toast(on ? "Approved posts will go to your scheduler" : "Sending paused") })}
        />
      )}
      {ready && <QueueLimitRow limit={scheduler.queueLimit} provider={scheduler.provider} />}
      {ready && (
        <FoldRow label="Channels">
          <ChannelMatcher />
        </FoldRow>
      )}
    </section>
  );
}

/**
 * Most posts to keep in the scheduler, per channel. Buffer's free plan holds 10, so the
 * outbox sends only up to the limit and the rest wait here, oldest approved first.
 * The stepper saves shortly after the last tap, so quick taps make one request.
 */
function QueueLimitRow({ limit, provider }: { limit: number | null; provider: string | null }) {
  const save = useSetupMutation(api.saveQueueLimit);
  const [n, setN] = useState(limit ?? 10);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const [on, setOn] = useState(limit !== null);
  useEffect(() => { setOn(limit !== null); if (limit !== null) setN(limit); }, [limit]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const done = { onError: (e: Error) => toast(e.message, { error: true }) };
  const change = (v: number) => {
    setN(v);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => save.mutate(v, { ...done, onSuccess: () => toast(`At most ${v} scheduled per channel`) }), 400);
  };
  return (
    <>
      <SwitchRow
        title="Most posts to keep in the scheduler"
        desc={on
          ? `On. At most ${n} posts wait in each channel's queue. Other approved posts stay here, oldest first, and go as posts go out.`
          : provider === "buffer"
            ? "Off. Every approved post is sent. Buffer's free plan holds only 10 per channel, so extras would fail."
            : "Off. Every approved post is sent right away."}
        checked={on}
        onChange={(v) => { setOn(v); clearTimeout(timer.current); save.mutate(v ? n : null, { ...done, onSuccess: () => toast(v ? `At most ${n} scheduled per channel` : "No limit on the scheduler's queue") }); }}
      />
      {on && (
        <Field label="Posts per channel">
          <NumberStepper label="Posts per channel" value={n} min={1} max={100} onChange={change} />
        </Field>
      )}
    </>
  );
}

export function AiSection() {
  const ai = useConfig().data?.ai;
  const fallback = useSetupMutation(api.saveAi);
  const routineReady = !!ai?.routines.create.id && !!ai.routines.create.hasToken;
  return (
    <section className="pl-glasscard pl-setsec" id="ai" aria-labelledby="set-ai">
      <div className="pl-setsec__head"><h2 id="set-ai">Claude</h2></div>
      <AiForm requireChange submitLabel="Save" onSaved={() => toast("Claude settings saved")} />
      {ai?.engine === "local" && (
        <FoldRow label="When your computer is off" value={ai.offlineFallback ? "Routines cover" : "Runs wait"}>
        <SwitchRow
          title="If the computer is offline, use routines"
          desc={!ai.offlineFallback
            ? "Off. When your computer hasn't checked in for a day, scheduled runs are skipped and Home says so."
            : routineReady
              ? "On. When your computer hasn't checked in for a day, scheduled runs go to your Research and draft routine instead."
              : "On, but the Research and draft routine isn't set up. Under Advanced, pick Claude Code routines, add it and save, then switch back to your computer."}
          checked={ai.offlineFallback}
          onChange={(on) => fallback.mutate({ engine: "local", offlineFallback: on }, { onSuccess: () => toast(on ? "Routines will cover for your computer" : "Routines won't cover for your computer") })}
        />
        </FoldRow>
      )}
    </section>
  );
}
