import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { APP_NAME, type Parts } from "@postline/shared";
import { BrandMark, Button, Icon, Sk, StepBars, type IconName } from "../components/ui";
import { WorkspaceForm } from "../components/setup/WorkspaceForm";
import { ProjectForm } from "../components/setup/ProjectForm";
import { AccountsEditor } from "../components/setup/AccountsEditor";
import { SchedulerForm } from "../components/setup/SchedulerForm";
import { AiForm } from "../components/setup/AiForm";
import { ChannelMatcher } from "../components/setup/ChannelMatcher";
import { PartsPicker } from "../components/setup/PartsPicker";
import { api, type SetupState } from "../lib/api";
import { useAccounts, useConfig, useProjects, useSetup, useSetupMutation } from "../lib/queries";
import "./Setup.css";

// 0 welcome, 1 workspace, 2 parts, 3 project, 4 accounts, 5 scheduler, 6 your computer, 7 done.
type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7;
const TOTAL = 6;

/** Where to pick up: the first step that isn't done yet. A fresh install starts at the welcome (0). */
const firstOpen = (s: SetupState): Step =>
  !s.steps.project ? (s.workspace.name === "Default" ? 0 : 2)
  : !s.steps.accounts ? 4
  : !s.steps.scheduler && s.workspace.parts.plan ? 5
  : !s.steps.ai ? 6 : 7;

/** First-run setup. Shown instead of the app until it is finished; skipped steps become to-dos on Today. */
export function Setup() {
  const setup = useSetup();
  const [step, setStep] = useState<Step | null>(null);
  useEffect(() => {
    if (setup.data && step === null) setStep(firstOpen(setup.data));
  }, [setup.data, step]);

  if (setup.data?.completed && step !== 7) return <Navigate to="/p/all/home" replace />;
  return (
    <main className="pl-setup">
      <section className="pl-glasscard pl-setup__card" aria-live="polite">
        {!setup.data || step === null ? <SetupSkeleton /> : <StepView step={step} setStep={setStep} setup={setup.data} />}
      </section>
    </main>
  );
}

function SetupSkeleton() {
  return (
    <div className="pl-setup__body">
      <Sk w={36} h={36} r={12} />
      <Sk w="70%" h={30} />
      <Sk h={14} />
      <Sk h={42} />
    </div>
  );
}

function Head({ step }: { step: Step }) {
  return (
    <div className="pl-setup__top">
      <BrandMark />
      {step >= 1 && step <= TOTAL && <StepBars step={step} total={TOTAL} />}
    </div>
  );
}

function StepView({ step, setStep, setup }: { step: Step; setStep: (s: Step) => void; setup: SetupState }) {
  const nav = useNavigate();
  const projects = useProjects();
  const [projectId, setProjectId] = useState<string | null>(null);
  const [matching, setMatching] = useState(false);
  const current = projectId ? projects.data?.find((p) => p.id === projectId) : projects.data?.at(-1);
  // Naming the workspace also takes this device's time zone; Settings > Projects > Workspace changes it.
  const rename = useSetupMutation((name: string) => api.updateWorkspace({ name, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone || undefined }));
  const create = useSetupMutation(api.createProject);
  const finish = useSetupMutation(api.completeSetup);
  const back = (s: Step) => <Button variant="ghost" onClick={() => setStep(s)}>Back</Button>;
  const done = () => finish.mutate(undefined, { onSuccess: () => setStep(7) });
  // The scheduler step belongs to Plan and post; without it, accounts go straight to your computer.
  const afterAccounts: Step = setup.workspace.parts.plan ? 5 : 6;

  switch (step) {
    case 0:
      return <Welcome onStart={() => setStep(1)} />;
    case 1:
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>Name your workspace</h1>
          <p className="pl-setup__lead">It appears at the top of the app. Usually your company or your own name.</p>
          <WorkspaceForm initial={setup.workspace.name === "Default" ? "" : setup.workspace.name} busy={rename.isPending} onSubmit={(n) => rename.mutate(n, { onSuccess: () => setStep(2) })} />
        </div>
      );
    case 2:
      return <PartsStep initial={setup.workspace.parts} onBack={() => setStep(1)} onNext={() => setStep(3)} />;
    case 3:
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>What are you posting about?</h1>
          <p className="pl-setup__lead">One project per product or brand. Claude researches the themes you give here. Voice and rules can be changed in Settings any time.</p>
          {current && setup.steps.project ? (
            <ProjectForm
              key={current.id}
              project={current}
              quick
              submitLabel="Continue"
              secondary={back(2)}
              onSubmit={async (d) => {
                await api.updateProject(current.id, { name: d.name, rules: { ...current.rules, ...d.rules } as typeof current.rules });
                await projects.refetch();
                setStep(4);
              }}
            />
          ) : (
            <ProjectForm
              quick
              submitLabel="Create project"
              secondary={back(2)}
              onSubmit={async (d) => {
                const { project } = await create.mutateAsync(d);
                setProjectId(project.id);
                setStep(4);
              }}
            />
          )}
        </div>
      );
    case 4:
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>Where should it post?</h1>
          <p className="pl-setup__lead">Add the accounts for {current?.name ?? "your project"}. Claude writes to each platform's length and style.</p>
          {current ? <AccountsEditor projectId={current.id} /> : <Sk h={160} />}
          <StepFoot projectId={current?.id} onBack={() => setStep(3)} onNext={() => setStep(afterAccounts)} />
        </div>
      );
    case 5:
      if (matching) {
        return (
          <div className="pl-setup__body">
            <Head step={step} />
            <h1>Match your accounts</h1>
            <p className="pl-setup__lead">We matched these by handle. Change any that are wrong.</p>
            <ChannelMatcher />
            <div className="pl-setupform__actions">
              <Button variant="ghost" onClick={() => setMatching(false)}>Back</Button>
              <Button variant="primary" onClick={() => setStep(6)}>Continue</Button>
            </div>
          </div>
        );
      }
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>Connect your scheduler</h1>
          <p className="pl-setup__lead">Approved posts go to your scheduler, and it posts them. Nothing is posted without your approval.</p>
          <SchedulerForm submitLabel="Continue" onSaved={(p) => (p === "none" ? setStep(6) : setMatching(true))} secondary={<Button variant="ghost" onClick={() => setStep(6)}>Skip for now</Button>} />
        </div>
      );
    case 6:
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>Run Claude on your computer</h1>
          <p className="pl-setup__lead">It uses the Claude plan you already have, so there's no API key to pay for. Cloud routines and API keys stay in Settings if you ever need them.</p>
          <AiForm runnerOnly submitLabel="Finish setup" onSaved={done} secondary={<Button variant="ghost" onClick={done}>Skip for now</Button>} />
        </div>
      );
    case 7:
      return <Done onGo={() => nav("/p/all/home", { replace: true })} />;
  }
}

const HOW: { icon: IconName; title: string; detail: string }[] = [
  { icon: "bulb", title: "You catch ideas", detail: "A line, a link or your own footage, whenever it comes to you" },
  { icon: "studio", title: "Claude makes", detail: "Posts, scripts or reels, on the Claude plan on your computer" },
  { icon: "inbox", title: "You approve", detail: "Nothing goes out without you; your scheduler posts the rest" },
];

/** First screen of a fresh install: what the app does, then one button into setup. */
function Welcome({ onStart }: { onStart: () => void }) {
  return (
    <div className="pl-setup__body pl-welcome">
      <BrandMark />
      <h1>Welcome to {APP_NAME}</h1>
      <p className="pl-setup__lead">Your social desk, run by Claude and approved by you.</p>
      <ol className="pl-welcome__how">
        {HOW.map((h) => (
          <li key={h.title}>
            <span className="pl-welcome__ico"><Icon name={h.icon} size={18} /></span>
            <span><b>{h.title}</b><small>{h.detail}</small></span>
          </li>
        ))}
      </ol>
      <div className="pl-setupform__actions">
        <span className="pl-welcome__time">About five minutes</span>
        <Button variant="primary" icon="arrow-right" onClick={onStart}>Get started</Button>
      </div>
    </div>
  );
}

/** Accounts step footer: Continue needs at least one account, or the person can skip. */
function StepFoot({ projectId, onBack, onNext }: { projectId?: string; onBack: () => void; onNext: () => void }) {
  const accounts = useAccounts(projectId);
  const has = (accounts.data?.length ?? 0) > 0;
  return (
    <div className="pl-setupform__actions">
      <Button variant="ghost" onClick={onBack}>Back</Button>
      <Button variant={has ? "primary" : "secondary"} onClick={onNext}>{has ? "Continue" : "Skip for now"}</Button>
    </div>
  );
}

function Done({ onGo }: { onGo: () => void }) {
  const setup = useSetup().data;
  const config = useConfig().data;
  const projects = useProjects().data ?? [];
  const nav = useNavigate();
  // The pipeline is worth opening only when Claude is connected and there's a project to run.
  const first = setup?.steps.ai && projects.length === 1 ? projects[0]! : null;
  const rows = [
    { label: projects.length === 1 ? projects[0]!.name : `${projects.length} projects`, ok: !!setup?.steps.project, detail: `${setup?.counts.accounts ?? 0} ${setup?.counts.accounts === 1 ? "account" : "accounts"}` },
    ...(setup?.workspace.parts.plan === false ? [] : [{ label: "Scheduler", ok: !!setup?.steps.scheduler, detail: setup?.steps.scheduler ? (config?.scheduler.provider === "none" ? "Later" : "Connected") : "Not yet" }]),
    { label: "Your computer", ok: !!setup?.steps.ai, detail: setup?.steps.ai ? (config?.ai.engine === "local" ? "Runs on your Claude plan" : "Connected") : "Not yet" },
  ];
  return (
    <div className="pl-setup__body">
      <div className="pl-setup__top"><BrandMark /></div>
      <h1>You're set up</h1>
      <p className="pl-setup__lead">{first ? `${first.name} starts with the basic steps: research, angles, drafts, checks, then you. Try it once with a single draft to see what Claude makes.` : "Anything you skipped waits for you at the top of Home."}</p>
      <ul className="pl-setup__checks">
        {rows.map((r) => (
          <li key={r.label}>
            <span data-tone={r.ok ? "ok" : "todo"}><Icon name={r.ok ? "check" : "clock"} size={16} /></span>
            <span className="pl-setup__checkname">{r.label}</span>
            <span className="pl-setup__checkdetail">{r.detail}</span>
          </li>
        ))}
      </ul>
      <div className="pl-setupform__actions">
        {first ? <Button variant="ghost" onClick={onGo}>Go to Home</Button> : <span />}
        {first ? (
          <Button variant="primary" icon="flow" onClick={() => nav(`/p/${first.slug}/make?tab=recipes`, { replace: true })}>Open your recipe</Button>
        ) : (
          <Button variant="primary" icon="arrow-right" onClick={onGo}>Go to Home</Button>
        )}
      </div>
    </div>
  );
}

/** Step 2: the parts of the journey this person uses. Saved on Continue; Settings > Workspace changes it later. */
function PartsStep({ initial, onBack, onNext }: { initial: Parts; onBack: () => void; onNext: () => void }) {
  const [parts, setParts] = useState<Parts>(initial);
  const save = useSetupMutation((p: Parts) => api.updateWorkspace({ parts: p }));
  return (
    <div className="pl-setup__body">
      <Head step={2} />
      <h1>What will you use {APP_NAME} for</h1>
      <p className="pl-setup__lead">Pick the parts you need. The rest stays out of your menu, and you can turn it on later in Settings.</p>
      <PartsPicker value={parts} onChange={(part, on) => setParts({ ...parts, [part]: on })} />
      <div className="pl-setupform__actions">
        <Button variant="ghost" onClick={onBack}>Back</Button>
        <Button variant="primary" disabled={save.isPending} onClick={() => save.mutate(parts, { onSuccess: onNext })}>Continue</Button>
      </div>
    </div>
  );
}
