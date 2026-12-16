import { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router";
import { AccentPicker, AngleDial, Button, EmptyState, Icon, SceneTiles, Segmented, SettingGroup, Sk, Slider, StyleCards, Tabs, tabPanelProps, type Tab } from "../components/ui";
import { WallpaperPicker } from "../components/WallpaperPicker";
import { ProjectSettings } from "../components/pipeline/ProjectSettings";
import { useProject } from "../lib/project";
import { usePhone } from "../lib/phone";
import { EditOnComputer } from "../components/phone/EditOnComputer";
import { ProjectsSection } from "./settings/ProjectsSection";
import { WorkspaceSection } from "./settings/WorkspaceSection";
import { PartsSection } from "./settings/PartsSection";
import { AiSection, SchedulerSection } from "./settings/ConnectionsSection";
import { AgentsSection } from "./settings/AgentsSection";
import { MediaSection } from "./settings/MediaSection";
import { ACCENTS, GRADIENTS, MODES, PALETTES, RUN_VISUALS, SIDEBARS, setAppearance, styleChange, STYLES, SURFACES, useAppearance, GLASS_WALL_STYLES, WALL_STYLES, WALLPAPERS, wallpaperOf, type Appearance } from "../lib/theme";
import "./Settings.css";

const SURFACE_HINT: Record<Appearance["surface"], string> = {
  clear: "More of the background shows through",
  frosted: "Soft frost, easy to read",
  solid: "Opaque panels, no frost",
};

type TabId = "project" | "appearance" | "projects" | "connections" | "media" | "agents";
const TABS: readonly Tab<TabId>[] = [
  { id: "project", label: "Project", icon: "settings" },
  { id: "appearance", label: "Appearance", icon: "palette" },
  { id: "projects", label: "Workspace", icon: "layers" },
  { id: "connections", label: "Scheduler and AI", icon: "plug" },
  { id: "media", label: "Media", icon: "image" },
  { id: "agents", label: "Agents", icon: "bot" },
];
// Old links point at a section (#scheduler, #ai, #projects); each lives on one tab.
const TAB_OF_HASH: Record<string, TabId> = { scheduler: "connections", ai: "connections", projects: "projects", workspace: "projects", parts: "projects", media: "media", agents: "agents" };

const nameOf = <T extends string>(list: readonly { id: T; label: string }[], id: T) => list.find((x) => x.id === id)?.label ?? "";

/** What the preview caption says about the wallpaper. */
function wallName(a: Appearance): string {
  if (a.wallpaper === "upload") return "your own photo";
  if (a.wallpaper === "none" || !wallpaperOf(a)) return "no wallpaper";
  return WALLPAPERS.find((w) => w.id === a.wallpaper)?.label ?? "";
}

/** A live, decorative miniature of Home in the chosen look. Uses the real tokens and wallpaper layers, so it is always exact. */
function LookPreview({ a }: { a: Appearance }) {
  const styleName = STYLES.find((s) => s.value === a.style)?.label ?? "";
  const accent = a.accent === "auto" ? "accent from the wallpaper" : `${nameOf(ACCENTS, a.accent).toLowerCase()} accent`;
  return (
    <figure className="pl-look__fig">
      <div className="pl-look__stage" data-grad={a.gradient} aria-hidden="true">
        <span className="pl-look__wall">
          <span className="pl-wall__img" />
          <span className="pl-wall__tone" />
          <span className="pl-wall__dim" />
        </span>
        <span className="pl-look__win">
          <span className="pl-look__rail">
            <i data-on="true" /><i /><i /><i />
          </span>
          <span className="pl-look__body">
            <span className="pl-look__hero">Covered until Thursday</span>
            <span className="pl-look__tiles">
              <span className="pl-look__tile"><b>4</b><small>To review</small></span>
              <span className="pl-look__tile"><b>12</b><small>Scheduled</small></span>
              <span className="pl-look__tile"><b data-tone="accent">2</b><small>Empty slots</small></span>
            </span>
            <span className="pl-look__post">
              <span className="pl-look__line" />
              <span className="pl-look__line pl-look__line--short" />
              <span className="pl-look__cta"><Icon name="inbox" size={14} />Review 4 posts</span>
            </span>
          </span>
        </span>
      </div>
      <figcaption className="pl-look__cap">
        {WALL_STYLES.includes(a.style)
          ? `${styleName} over ${wallName(a)}, ${accent}`
          : a.style === "glass"
            ? `Glass in ${nameOf(PALETTES, a.palette).toLowerCase()}, ${nameOf(GRADIENTS, a.gradient).toLowerCase()} background, ${accent}`
            : `Lightbox in ${nameOf(PALETTES, a.palette).toLowerCase()}, ${accent}, posts on lit paper`}
      </figcaption>
    </figure>
  );
}

function AppearanceTab({ a }: { a: Appearance }) {
  const glass = a.style === "glass";
  const wall = WALL_STYLES.includes(a.style);
  const showsPhoto = wallpaperOf(a) !== null;
  return (
    <section className="pl-look" aria-label="Appearance">
      <div className="pl-look__side">
        <LookPreview a={a} />
      </div>
      <div className="pl-look__controls">
        <SettingGroup title="Style">
          <StyleCards label="Style" value={a.style} options={STYLES} onChange={(style) => setAppearance(styleChange(a, style))} />
        </SettingGroup>
        {wall && (
          <SettingGroup title="Wallpaper" hint={a.wallpaper === "none" ? "The palette's colour shows instead" : undefined}>
            <WallpaperPicker a={a} />
          </SettingGroup>
        )}
        {wall && showsPhoto && (
          <SettingGroup title="Wallpaper light">
            <div className="pl-look__sliders">
              <Slider label="Dim" value={a.dim} min={0} max={80} step={5} onChange={(dim) => setAppearance({ dim })} show={(v) => `${v}%`} />
              <Slider label="Blur" value={a.blur} min={0} max={24} step={2} onChange={(blur) => setAppearance({ blur })} show={(v) => (v === 0 ? "Off" : `${v}px`)} />
            </div>
          </SettingGroup>
        )}
        <SettingGroup title="Mode" hint={a.mode === "auto" ? "Follows your system" : undefined}>
          <Segmented label="Mode" value={a.mode} options={[...MODES]} onChange={(mode) => setAppearance({ mode })} />
        </SettingGroup>
        <SettingGroup title="Accent" hint={a.accent === "auto" ? (showsPhoto ? "Taken from your wallpaper" : "Coral until a wallpaper shows") : nameOf(ACCENTS, a.accent)}>
          <AccentPicker label="Accent" value={a.accent} options={ACCENTS} onChange={(accent) => setAppearance({ accent })} />
        </SettingGroup>
        <SettingGroup title="Palette" hint={wall ? "Page and panel colours" : glass ? "Background and surfaces" : "Background and panels"}>
          <SceneTiles kind="palette" label="Palette" value={a.palette} options={PALETTES} onChange={(palette) => setAppearance({ palette })} />
        </SettingGroup>
        {glass && (
          <SettingGroup title="Background" hint="How the colours spread">
            <SceneTiles kind="gradient" label="Background" value={a.gradient} options={GRADIENTS} onChange={(gradient) => setAppearance({ gradient })} />
          </SettingGroup>
        )}
        {glass && a.gradient !== "solid" && (
          <SettingGroup title="Direction" hint="Where the light comes from">
            <AngleDial label="Background direction" value={a.angle} onChange={(angle) => setAppearance({ angle })} />
          </SettingGroup>
        )}
        {(glass || GLASS_WALL_STYLES.includes(a.style)) && (
          <SettingGroup title="Surface" hint={SURFACE_HINT[a.surface]}>
            <Segmented label="Surface" value={a.surface} options={[...SURFACES]} onChange={(surface) => setAppearance({ surface })} />
          </SettingGroup>
        )}
        <SettingGroup title="Sidebar" hint={a.sidebar === "icons" ? "Slim icons, names on hover" : "Names grouped by phase on wide screens"}>
          <Segmented label="Sidebar" value={a.sidebar} options={[...SIDEBARS]} onChange={(sidebar) => setAppearance({ sidebar })} />
        </SettingGroup>
        <SettingGroup title="Run visual" hint="What moves while you watch a run">
          <Segmented label="Run visual" value={a.runVisual} options={[...RUN_VISUALS]} onChange={(runVisual) => setAppearance({ runVisual })} />
        </SettingGroup>
      </div>
    </section>
  );
}

/** The project picked in the main menu (all projects shows the first): voice, themes, accounts, guardrails, score bar. */
function ProjectTab() {
  const { project, projects, loading } = useProject();
  const nav = useNavigate();
  const current = project ?? projects[0] ?? null;
  if (loading) return <Sk h={420} r={14} />;
  if (!current) return <EmptyState title="No projects yet">Add one under Projects.</EmptyState>;
  return <ProjectSettings key={current.id} project={current} onArchived={() => nav("/p/all/home")} />;
}

export function Settings() {
  const a = useAppearance();
  const { hash } = useLocation();
  const [params, setParams] = useSearchParams();
  const fromHash = TAB_OF_HASH[hash.slice(1)];
  const { project } = useProject();
  const phone = usePhone();
  // With one project picked, Settings opens on it; across all projects (and on a phone), on the look.
  const tab: TabId = TABS.some((t) => t.id === params.get("tab")) ? (params.get("tab") as TabId) : fromHash ?? (project && !phone ? "project" : "appearance");
  const pick = (id: TabId) => setParams((p) => { p.set("tab", id); return p; }, { replace: true });
  // On a phone only Appearance opens straight away; the rest is set up on a computer, one tap away if needed.
  const [anyway, setAnyway] = useState(false);
  const onComputer = phone && tab !== "appearance" && !anyway;

  // Links from Today's to-dos point at a section (#scheduler, #ai): open its tab, then scroll to it.
  useEffect(() => {
    if (!hash) return;
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 50);
    return () => window.clearTimeout(t);
  }, [hash]);

  return (
    <div className="pl-page pl-settings">
      <h1>Settings</h1>
      <Tabs label="Settings" tabs={TABS} value={tab} onChange={pick} />
      <div className="pl-settings__panel" {...tabPanelProps(tab)}>
        {onComputer && (
          <EditOnComputer action={<Button size="sm" onClick={() => setAnyway(true)}>Open here</Button>}>
            {TABS.find((t) => t.id === tab)?.label} settings are made for a computer
          </EditOnComputer>
        )}
        {!onComputer && (
          <>
            {tab === "project" && <ProjectTab />}
            {tab === "appearance" && <AppearanceTab a={a} />}
            {tab === "projects" && <div className="pl-settings__stack"><WorkspaceSection /><PartsSection /><ProjectsSection /></div>}
            {tab === "agents" && <AgentsSection />}
            {tab === "media" && <MediaSection />}
            {tab === "connections" && (
              <div className="pl-setsec__pair">
                <SchedulerSection />
                <AiSection />
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
