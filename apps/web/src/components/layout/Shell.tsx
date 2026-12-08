import { useEffect, type ReactNode } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { BrandMark, Icon, IconButton, IconLink, Menu, ProjectDot, type IconName, type MenuItem } from "../ui";
import { useOverlayParam, useProject } from "../../lib/project";
import { useShortcuts } from "../../lib/shortcuts";
import { loadAppearance, MODES, setAppearance } from "../../lib/theme";
import { PostDrawer } from "../../screens/PostDrawer";
import { RunSheet } from "../../screens/RunSheet";
import { RunLog } from "../../screens/RunLog";
import { PipelineSheet } from "../../screens/PipelineSheet";
import { SearchSheet } from "../../screens/SearchSheet";
import { AgentIsland } from "../AgentIsland";
import { ShortcutsSheet } from "../../screens/ShortcutsSheet";
import "./Shell.css";

const NAV: { to: string; icon: IconName; label: string }[] = [
  { to: "today", icon: "home", label: "Today" },
  { to: "review", icon: "inbox", label: "Review" },
  { to: "board", icon: "board", label: "Board" },
  { to: "studio", icon: "studio", label: "Studio" },
  { to: "calendar", icon: "calendar", label: "Calendar" },
  { to: "results", icon: "results", label: "Results" },
];

export function ProjectSwitcher({ compact }: { compact?: boolean }) {
  const { slug, project, projects } = useProject();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const section = pathname.split("/")[3] ?? "today";
  const go = (s: string) => nav(`/p/${s}/${section}`);
  const items: MenuItem[] = [
    { label: "All projects", icon: slug === "all" ? "check" : undefined, onSelect: () => go("all") },
    "separator",
    ...projects.map((p): MenuItem => ({ label: p.name, icon: p.slug === slug ? "check" : undefined, onSelect: () => go(p.slug) })),
  ];
  return (
    <Menu
      placement={compact ? "right-start" : "bottom-start"}
      items={items}
      trigger={
        <button type="button" className={`pl-projbtn${compact ? " pl-projbtn--icon" : ""}`} aria-label={`Project: ${project?.name ?? "All projects"}`}>
          {project ? <ProjectDot accent={project.accent} /> : <Icon name="list" size={16} />}
          {!compact && <span>{project?.name ?? "All projects"}</span>}
          {!compact && <Icon name="chevron-down" size={16} />}
        </button>
      }
    />
  );
}

/** Quick theme menu: light, dark or auto, plus the way into the full appearance settings. */
function themeItems(openSettings: () => void): MenuItem[] {
  const mode = loadAppearance().mode;
  return [
    ...MODES.map((m): MenuItem => ({ label: `${m.label} theme`, icon: mode === m.value ? "check" : undefined, onSelect: () => setAppearance({ mode: m.value }) })),
    "separator",
    { label: "Appearance settings", icon: "palette", onSelect: openSettings },
  ];
}

/** App frame: left rail on laptops, top bar + bottom tabs on phones. Overlays live here so any screen can open them. */
export function Shell({ children }: { children?: ReactNode }) {
  const { slug } = useProject();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [, setKeys] = useOverlayParam("keys");
  const [, setFind] = useOverlayParam("find");
  const [, setRun] = useOverlayParam("run");
  const base = `/p/${slug}`;
  useShortcuts({ "?": () => setKeys("1"), "/": () => setFind("1"), g: () => nav(`${base}/today`) });
  const openSettings = () => nav(`${base}/settings`);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const tab = (to: string, icon: IconName, label: string) => (
    <button type="button" className="pl-tab" aria-current={pathname.startsWith(`${base}/${to}`) ? "page" : undefined} onClick={() => nav(`${base}/${to}`)}>
      <Icon name={icon} />
      {label}
    </button>
  );
  // Review is a focused session: the rail stays, the strip and phone tabs step aside for its own bars.
  const focus = pathname.startsWith(`${base}/review`);
  return (
    <div className="pl-shell" data-focus={focus || undefined}>
      <nav className="pl-rail" aria-label="Main" data-menu-anchor>
        <BrandMark />
        <div className="pl-rail__proj"><ProjectSwitcher compact /></div>
        {NAV.map((n) => <IconLink key={n.to} to={`${base}/${n.to}`} icon={n.icon} label={n.label} />)}
        <div className="pl-rail__end">
          <IconButton icon="keyboard" label="Keyboard shortcuts" onClick={() => setKeys("1")} />
          <Menu placement="right-end" items={themeItems(openSettings)} trigger={<IconButton icon="moon" label="Theme" />} />
          <IconLink to={`${base}/settings`} icon="settings" label="Settings" />
        </div>
      </nav>
      <main className="pl-main">
        <div className="pl-topbar">
          <ProjectSwitcher />
          <span className="pl-topbar__acts">
            <IconButton icon="search" label="Search posts" onClick={() => setFind("1")} />
            <Menu items={themeItems(openSettings)} trigger={<IconButton icon="moon" label="Theme" />} />
          </span>
        </div>
        <div className="pl-strip">
          <AgentIsland />
          <div className="pl-strip__acts">
            <IconButton icon="search" label="Search posts" onClick={() => setFind("1")} />
            <IconButton icon="plus" label="New ideas" onClick={() => setRun("1")} />
          </div>
        </div>
        {children ?? <Outlet />}
      </main>
      <nav className="pl-tabs" aria-label="Main">
        {tab("today", "home", "Today")}
        {tab("review", "inbox", "Review")}
        {tab("board", "board", "Board")}
        <Menu
          placement="top-end"
          items={[
            { label: "Studio", icon: "studio", onSelect: () => nav(`${base}/studio`) },
            { label: "Calendar", icon: "calendar", onSelect: () => nav(`${base}/calendar`) },
            { label: "Results", icon: "results", onSelect: () => nav(`${base}/results`) },
            { label: "Settings", icon: "settings", onSelect: () => nav(`${base}/settings`) },
          ]}
          trigger={<button type="button" className="pl-tab"><Icon name="more" />More</button>}
        />
      </nav>
      <Overlays />
    </div>
  );
}

export function Overlays() {
  return (
    <>
      <PostDrawer />
      <RunSheet />
      <RunLog />
      <PipelineSheet />
      <SearchSheet />
      <ShortcutsSheet />
    </>
  );
}
