import type { CSSProperties, ReactNode } from "react";
import { AccentPicker, EmptyState, Icon, Segmented, Switch, WallpaperPicker, type IconName } from "../components/ui";
import { ACCENTS, GLASS, MODES, setAppearance, STYLES, useAppearance, WALLPAPERS } from "../lib/theme";
import "./Settings.css";

function Row({ icon, tone, title, detail, control, children }: { icon: IconName; tone: number; title: string; detail: string; control?: ReactNode; children?: ReactNode }) {
  return (
    <div className="pl-set__row">
      <span className="pl-set__ico" style={{ "--tile": `var(--project-${tone})` } as CSSProperties}><Icon name={icon} size={16} /></span>
      <div className="pl-set__text">
        <b>{title}</b>
        <span>{detail}</span>
      </div>
      {control && <div className="pl-set__ctl">{control}</div>}
      {children && <div className="pl-set__wide">{children}</div>}
    </div>
  );
}

export function Settings() {
  const a = useAppearance();
  const glass = a.style === "glass";
  const label = <T extends string>(list: readonly { id: T; label: string }[], id: T) => list.find((x) => x.id === id)?.label ?? "";
  return (
    <div className="pl-page pl-settings">
      <h1>Settings</h1>

      <section className="pl-set" aria-labelledby="set-appearance">
        <div className="pl-set__head">
          <h2 id="set-appearance">Appearance</h2>
          <p>The whole app re-tints through its glass</p>
        </div>
        <Row icon="contrast" tone={2} title="Theme" detail="Auto follows your system" control={<Segmented label="Theme" value={a.mode} options={[...MODES]} onChange={(mode) => setAppearance({ mode })} />} />
        <Row icon="studio" tone={3} title="Style" detail={glass ? "Frosted panels over a wallpaper" : "Flat panels, posts on lit paper"} control={<Segmented label="Style" value={a.style} options={[...STYLES]} onChange={(style) => setAppearance({ style })} />} />
        {glass && (
          <>
            <Row icon="image" tone={1} title="Wallpaper" detail={label(WALLPAPERS, a.wallpaper)}>
              <WallpaperPicker label="Wallpaper" value={a.wallpaper} options={WALLPAPERS} onChange={(wallpaper) => setAppearance({ wallpaper })} />
            </Row>
            <Row icon="palette" tone={5} title="Accent" detail={label(ACCENTS, a.accent)}>
              <AccentPicker label="Accent" value={a.accent} options={ACCENTS} onChange={(accent) => setAppearance({ accent })} />
            </Row>
            <Row icon="layers" tone={2} title="Glass" detail="Clear shows more of the wallpaper" control={<Segmented label="Glass" value={a.glass} options={[...GLASS]} onChange={(g) => setAppearance({ glass: g })} />} />
            <Row icon="droplet" tone={4} title="Reduce transparency" detail="Solid surfaces, no frost" control={<Switch label="Reduce transparency" checked={a.solid} onChange={(solid) => setAppearance({ solid })} />} />
          </>
        )}
      </section>

      <EmptyState title="Projects and scheduler">Project rules, channels, your scheduler connection and run history arrive here with milestone 5.</EmptyState>
    </div>
  );
}
