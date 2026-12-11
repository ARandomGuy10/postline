import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router";
import { APP_NAME } from "@postline/shared";
import { BrandMark, Button, Icon, Sk, StepBars, type IconName } from "../components/ui";
import { WorkspaceForm } from "../components/setup/WorkspaceForm";
import { ProjectForm } from "../components/setup/ProjectForm";
import { AccountsEditor } from "../components/setup/AccountsEditor";
import { SchedulerForm } from "../components/setup/SchedulerForm";
import { AiForm } from "../components/setup/AiForm";
import { ChannelMatcher } from "../components/setup/ChannelMatcher";
import { api, type SetupState } from "../lib/api";
import { useAccounts, useConfig, useProjects, useSetup, useSetupMutation } from "../lib/queries";
import "./Setup.css";

type Step = 0 | 1 | 2 | 3 | 4 | 5 | 6;
const TOTAL = 5;

/** Where to pick up: the first step that isn't done yet. A fresh install starts at the welcome (0). */
const firstOpen = (s: SetupState): Step => (!s.steps.project ? (s.workspace.name === "Default" ? 0 : 2) : !s.steps.accounts ? 3 : !s.steps.scheduler ? 4 : !s.steps.ai ? 5 : 6);

/** First-run setup. Shown instead of the app until it is finished; skipped steps become to-dos on Today. */
export function Setup() {
  const setup = useSetup();
  const [step, setStep] = useState<Step | null>(null);
  useEffect(() => {
    if (setup.data && step === null) setStep(firstOpen(setup.data));
  }, [setup.data, step]);

  if (setup.data?.completed && step !== 6) return <Navigate to="/p/all/today" replace />;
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
  const done = () => finish.mutate(undefined, { onSuccess: () => setStep(6) });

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
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>What are you posting about?</h1>
          <p className="pl-setup__lead">One project per product or brand. Claude researches the themes you give here. Voice and rules can be changed in Studio any time.</p>
          {current && setup.steps.project ? (
            <ProjectForm
              key={current.id}
              project={current}
              quick
              submitLabel="Continue"
              secondary={back(1)}
              onSubmit={async (d) => {
                await api.updateProject(current.id, { name: d.name, rules: { ...current.rules, ...d.rules } as typeof current.rules });
                await projects.refetch();
                setStep(3);
              }}
            />
          ) : (
            <ProjectForm
              quick
              submitLabel="Create project"
              secondary={back(1)}
              onSubmit={async (d) => {
                const { project } = await create.mutateAsync(d);
                setProjectId(project.id);
                setStep(3);
              }}
            />
          )}
        </div>
      );
    case 3:
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>Where should it post?</h1>
          <p className="pl-setup__lead">Add the accounts for {current?.name ?? "your project"}. Claude writes to each platform's length and style.</p>
          {current ? <AccountsEditor projectId={current.id} /> : <Sk h={160} />}
          <StepFoot projectId={current?.id} onBack={() => setStep(2)} onNext={() => setStep(4)} />
        </div>
      );
    case 4:
      if (matching) {
        return (
          <div className="pl-setup__body">
            <Head step={step} />
            <h1>Match your accounts</h1>
            <p className="pl-setup__lead">We matched these by handle. Change any that are wrong.</p>
            <ChannelMatcher />
            <div className="pl-setupform__actions">
              <Button variant="ghost" onClick={() => setMatching(false)}>Back</Button>
              <Button variant="primary" onClick={() => setStep(5)}>Continue</Button>
            </div>
          </div>
        );
      }
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>Connect your scheduler</h1>
          <p className="pl-setup__lead">Approved posts go to your scheduler, and it posts them. Nothing is posted without your approval.</p>
          <SchedulerForm submitLabel="Continue" onSaved={(p) => (p === "none" ? setStep(5) : setMatching(true))} secondary={<Button variant="ghost" onClick={() => setStep(5)}>Skip for now</Button>} />
        </div>
      );
    case 5:
      return (
        <div className="pl-setup__body">
          <Head step={step} />
          <h1>Connect Claude</h1>
          <p className="pl-setup__lead">Claude does the research, writing and scoring. Pick how it runs.</p>
          <AiForm submitLabel="Finish setup" onSaved={done} secondary={<Button variant="ghost" onClick={done}>Skip for now</Button>} />
        </div>
      );
    case 6:
      return <Done onGo={() => nav("/p/all/today", { replace: true })} />;
  }
}

const HOW: { icon: IconName; title: string; detail: string }[] = [
  { icon: "studio", title: "Claude drafts", detail: "Researches your topics and writes posts for each account" },
  { icon: "inbox", title: "You approve", detail: "Every post waits for you; edit, send back or reject" },
  { icon: "calendar", title: "Your scheduler posts", detail: "Approved posts fill your open slots automatically" },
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
    { label: "Scheduler", ok: !!setup?.steps.scheduler, detail: setup?.steps.scheduler ? (config?.scheduler.provider === "none" ? "Later" : "Connected") : "Not yet" },
    { label: "Claude", ok: !!setup?.steps.ai, detail: setup?.steps.ai ? "Connected" : "Not yet" },
  ];
  return (
    <div className="pl-setup__body">
      <div className="pl-setup__top"><BrandMark /></div>
      <h1>You're set up</h1>
      <p className="pl-setup__lead">{first ? `${first.name} starts with the basic steps: research, angles, drafts, checks, then you. Try it once with a single draft to see what Claude makes.` : "Anything you skipped waits for you at the top of Today."}</p>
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
        {first ? <Button variant="ghost" onClick={onGo}>Go to Today</Button> : <span />}
        {first ? (
          <Button variant="primary" icon="flow" onClick={() => nav(`/p/${first.slug}/studio?tab=pipeline`, { replace: true })}>Open your pipeline</Button>
        ) : (
          <Button variant="primary" icon="arrow-right" onClick={onGo}>Go to Today</Button>
        )}
      </div>
    </div>
  );
}
