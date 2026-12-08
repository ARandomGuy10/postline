import { SchedulerForm } from "../../components/setup/SchedulerForm";
import { AiForm } from "../../components/setup/AiForm";
import { ChannelMatcher } from "../../components/setup/ChannelMatcher";
import { FoldRow, SettingGroup, Switch, toast } from "../../components/ui";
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
      <SchedulerForm submitLabel="Save" onSaved={() => toast("Scheduler saved")} />
      {ready && (
        <SettingGroup title="Send approved posts" hint={scheduler.autoSend ? "Approved posts go to your scheduler's queue every hour" : "Off: approved posts wait here"}>
          <Switch
            label="Send approved posts to the scheduler"
            checked={scheduler.autoSend}
            onChange={(on) => autoSend.mutate(on, { onSuccess: () => toast(on ? "Approved posts will go to your scheduler" : "Sending paused") })}
          />
        </SettingGroup>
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
  return (
    <section className="pl-glasscard pl-setsec" id="ai" aria-labelledby="set-ai">
      <div className="pl-setsec__head"><h2 id="set-ai">Claude</h2></div>
      <AiForm submitLabel="Save" onSaved={() => toast("Claude settings saved")} />
    </section>
  );
}
