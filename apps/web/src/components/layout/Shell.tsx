import { useEffect, type ReactNode } from "react";
import { Outlet, useLocation, useNavigate } from "react-router";
import { APP_NAME } from "@postline/shared";
import { BrandMark, Icon, IconButton, Menu, ProjectDot, SideLink, type IconName, type MenuItem } from "../ui";
import { useOverlayParam, useProject } from "../../lib/project";
import { useShortcuts } from "../../lib/shortcuts";
import { loadAppearance, MODES, setAppearance } from "../../lib/theme";
import { PostDrawer } from "../../screens/PostDrawer";
import { RunSheet } from "../../screens/RunSheet";
import { RunLog } from "../../screens/RunLog";
import { SearchSheet } from "../../screens/SearchSheet";
import { AgentIsland } from "../AgentIsland";
import { CaptureButton } from "../CaptureButton";
import { navGroups, visibleNav } from "../../lib/nav";
import { useParts, useToday } from "../../lib/queries";
import { ShortcutsSheet } from "../../screens/ShortcutsSheet";
import { CaptureSheet } from "../capture/CaptureSheet";
import "./Shell.css";


export function ProjectSwitcher({ compact }: { compact?: boolean }) {
  const { slug, project, projects } = useProject();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const section = pathname.split("/")[3] ?? "home";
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
  useShortcuts({ "?": () => setKeys("1"), "/": () => setFind("1"), g: () => nav(`${base}/home`) });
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
  const parts = useParts();
  const items = visibleNav((p) => p === "make" || parts[p]);
  const reviewCount = useToday(slug).data?.reviewCount ?? 0;
  // Phones: two tabs, the capture button, one more tab, then More with the rest and Settings.
  const more = items.slice(3);
  // Review is a focused session: the rail stays, the strip and phone tabs step aside for its own bars.
  const focus = pathname.startsWith(`${base}/review`);
  return (
    <div className="pl-shell" data-focus={focus || undefined}>
      <nav className="pl-rail" aria-label="Main" data-menu-anchor>
        <div className="pl-rail__brand"><BrandMark /><span className="pl-rail__name">{APP_NAME}</span></div>
        <div className="pl-rail__proj"><ProjectSwitcher compact /></div>
        <div className="pl-rail__projwide"><ProjectSwitcher /></div>
        <div className="pl-rail__cap"><CaptureButton variant="rail" /></div>
        <div className="pl-rail__capwide"><CaptureButton variant="side" /></div>
        {navGroups(items).map((g) => (
          <div key={g.phase?.id ?? "home"} className="pl-rail__group" role="group" aria-label={g.phase?.label ?? "Home"}>
            {g.phase && <span className="pl-rail__phase" aria-hidden="true">{g.phase.label}</span>}
            {g.items.map((n) => <SideLink key={n.to} to={`${base}/${n.to}`} icon={n.icon} label={n.label} count={n.to === "review" ? reviewCount : undefined} />)}
          </div>
        ))}
        <div className="pl-rail__end">
          <IconButton icon="keyboard" label="Keyboard shortcuts" onClick={() => setKeys("1")} />
          <Menu placement="right-end" items={themeItems(openSettings)} trigger={<IconButton icon="moon" label="Theme" />} />
          <SideLink to={`${base}/settings`} icon="settings" label="Settings" />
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
            <IconButton icon="play" label="Start a run" onClick={() => setRun("1")} />
          </div>
        </div>
        {children ?? <Outlet />}
      </main>
      <nav className="pl-tabs" aria-label="Main">
        {items.slice(0, 2).map((n) => tab(n.to, n.icon, n.label))}
        <CaptureButton variant="tab" />
        {items[2] && tab(items[2].to, items[2].icon, items[2].label)}
        <Menu
          placement="top-end"
          items={[
            ...more.map((n): MenuItem => ({ label: n.label, icon: n.icon, onSelect: () => nav(`${base}/${n.to}`) })),
            { label: "Settings", icon: "settings", onSelect: () => nav(`${base}/settings`) },
          ]}
          trigger={<button type="button" className="pl-tab" aria-current={[...more.map((n) => n.to), "settings"].some((t) => pathname.startsWith(`${base}/${t}`)) ? "page" : undefined}><Icon name="more" />More</button>}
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
      <SearchSheet />
      <ShortcutsSheet />
      <CaptureSheet />
    </>
  );
}
