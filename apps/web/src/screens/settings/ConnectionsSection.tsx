import { SchedulerForm } from "../../components/setup/SchedulerForm";
import { AiForm } from "../../components/setup/AiForm";
import { ChannelMatcher } from "../../components/setup/ChannelMatcher";
import { FoldRow, SwitchRow, toast } from "../../components/ui";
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
      {ready && (
        <FoldRow label="Channels">
          <ChannelMatcher />
        </FoldRow>
      )}
    </section>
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
        <SwitchRow
          title="If the computer is offline, use routines"
          desc={!ai.offlineFallback
            ? "Off. When your computer hasn't checked in for a day, scheduled runs are skipped and Today says so."
            : routineReady
              ? "On. When your computer hasn't checked in for a day, scheduled runs go to your Research and draft routine instead."
              : "On, but the Research and draft routine isn't set up. Pick Claude Code routines above, add it and save, then switch back to your computer."}
          checked={ai.offlineFallback}
          onChange={(on) => fallback.mutate({ engine: "local", offlineFallback: on }, { onSuccess: () => toast(on ? "Routines will cover for your computer" : "Routines won't cover for your computer") })}
        />
      )}
    </section>
  );
}
