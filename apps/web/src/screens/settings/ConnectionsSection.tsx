import { SchedulerForm } from "../../components/setup/SchedulerForm";
import { AiForm } from "../../components/setup/AiForm";
import { ChannelMatcher } from "../../components/setup/ChannelMatcher";
import { FoldRow, toast } from "../../components/ui";
import { useConfig } from "../../lib/queries";

/** Settings > Scheduler and Settings > Claude, the same forms as setup steps 4 and 5. */
export function SchedulerSection() {
  const scheduler = useConfig().data?.scheduler;
  const ready = !!scheduler?.provider && scheduler.provider !== "none" && scheduler.hasKey;
  return (
    <section className="pl-glasscard pl-setsec" id="scheduler" aria-labelledby="set-scheduler">
      <div className="pl-setsec__head"><h2 id="set-scheduler">Scheduler</h2></div>
      <SchedulerForm submitLabel="Save" onSaved={() => toast("Scheduler saved")} />
      {ready && (
        <FoldRow label="Channels">
          <ChannelMatcher />
        </FoldRow>
      )}
    </section>
  );
}

export function AiSection() {
  return (
    <section className="pl-glasscard pl-setsec" id="ai" aria-labelledby="set-ai">
      <div className="pl-setsec__head"><h2 id="set-ai">Claude</h2></div>
      <AiForm submitLabel="Save" onSaved={() => toast("Claude settings saved")} />
    </section>
  );
}
