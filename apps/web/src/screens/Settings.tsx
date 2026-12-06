import { useEffect } from "react";
import { useLocation } from "react-router";
import { AccentPicker, Icon, SceneTiles, Segmented, SettingGroup } from "../components/ui";
import { ProjectsSection } from "./settings/ProjectsSection";
import { AiSection, SchedulerSection } from "./settings/ConnectionsSection";
import { ACCENTS, GRADIENTS, MODES, PALETTES, setAppearance, STYLES, SURFACES, useAppearance, type Appearance } from "../lib/theme";
import "./Settings.css";

const SURFACE_HINT: Record<Appearance["surface"], string> = {
  clear: "More of the background shows through",
  frosted: "Soft frost, easy to read",
  solid: "Opaque panels, no frost",
};

const nameOf = <T extends string>(list: readonly { id: T; label: string }[], id: T) => list.find((x) => x.id === id)?.label ?? "";

/** A live, decorative miniature of Today in the chosen look. Uses the real tokens, so it is always exact. */
function LookPreview({ a }: { a: Appearance }) {
  return (
    <figure className="pl-look__fig">
      <div className="pl-look__stage" data-grad={a.gradient} aria-hidden="true">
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
      </div>
      <figcaption className="pl-look__cap">
        {a.style === "glass"
          ? `${nameOf(PALETTES, a.palette)}, ${nameOf(GRADIENTS, a.gradient).toLowerCase()} background, ${nameOf(ACCENTS, a.accent).toLowerCase()} accent`
          : "Lightbox, flat panels with posts on lit paper"}
      </figcaption>
    </figure>
  );
}

export function Settings() {
  const a = useAppearance();
  const { hash } = useLocation();
  // Links from Today's to-dos point at a section (#scheduler, #ai).
  useEffect(() => {
    if (!hash) return;
    // After the Shell's own scroll-to-top on navigation.
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: "start" }), 50);
    return () => window.clearTimeout(t);
  }, [hash]);
  const glass = a.style === "glass";
  return (
    <div className="pl-page pl-settings">
      <h1>Settings</h1>

      <section className="pl-look" aria-labelledby="set-look">
        <div className="pl-look__side">
          <h2 id="set-look">Appearance</h2>
          <LookPreview a={a} />
        </div>
        <div className="pl-look__controls">
          <div className="pl-look__pair">
            <SettingGroup title="Mode" hint={a.mode === "auto" ? "Follows your system" : undefined}>
              <Segmented label="Mode" value={a.mode} options={[...MODES]} onChange={(mode) => setAppearance({ mode })} />
            </SettingGroup>
            <SettingGroup title="Style">
              <Segmented label="Style" value={a.style} options={[...STYLES]} onChange={(style) => setAppearance({ style })} />
            </SettingGroup>
          </div>
          {glass ? (
            <>
              <SettingGroup title="Palette" hint="Background and surfaces">
                <SceneTiles kind="palette" label="Palette" value={a.palette} options={PALETTES} onChange={(palette) => setAppearance({ palette })} />
              </SettingGroup>
              <SettingGroup title="Background" hint="How the colours spread">
                <SceneTiles kind="gradient" label="Background" value={a.gradient} options={GRADIENTS} onChange={(gradient) => setAppearance({ gradient })} />
              </SettingGroup>
              <SettingGroup title="Accent" hint={nameOf(ACCENTS, a.accent)}>
                <AccentPicker label="Accent" value={a.accent} options={ACCENTS} onChange={(accent) => setAppearance({ accent })} />
              </SettingGroup>
              <SettingGroup title="Surface" hint={SURFACE_HINT[a.surface]}>
                <Segmented label="Surface" value={a.surface} options={[...SURFACES]} onChange={(surface) => setAppearance({ surface })} />
              </SettingGroup>
            </>
          ) : (
            <p className="pl-look__note">Palette, background and accent belong to the Glass style. Switch to Glass to change them.</p>
          )}
        </div>
      </section>

      <ProjectsSection />
      <div className="pl-setsec__pair">
        <SchedulerSection />
        <AiSection />
      </div>
    </div>
  );
}
