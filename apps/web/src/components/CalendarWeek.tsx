import type { ReactNode } from "react";
import type { Post, Project } from "../lib/api";
import { Ghost, ProjectDot, StageLabel } from "./ui";
import "./CalendarWeek.css";

/** Monday 00:00 local of the week that holds `d`. */
export function weekStart(d: Date): Date {
  const s = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  s.setDate(s.getDate() - ((s.getDay() + 6) % 7));
  return s;
}

export const postTime = (p: Post) => p.scheduled_at ?? p.posted_at;

const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const dayFmt = new Intl.DateTimeFormat(undefined, { weekday: "short" });
const timeFmt = new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit" });

function Day({ date, children }: { date: Date; children?: ReactNode }) {
  const today = sameDay(date, new Date());
  return (
    <section className="pl-week__day" data-today={today || undefined} aria-label={date.toDateString()}>
      <h2 className="pl-week__head"><span>{dayFmt.format(date)}</span><b>{date.getDate()}</b></h2>
      {children}
    </section>
  );
}

/** Seven day lanes, Monday first; each post sits on the day it goes (or went) out. */
export function CalendarWeek({ start, posts, projects, onOpen }: { start: Date; posts: Post[]; projects: Project[]; onOpen: (id: string) => void }) {
  const days = Array.from({ length: 7 }, (_, i) => new Date(start.getFullYear(), start.getMonth(), start.getDate() + i));
  return (
    <div className="pl-week">
      {days.map((d) => {
        const mine = posts
          .filter((p) => { const t = postTime(p); return t && sameDay(new Date(t), d); })
          .sort((a, b) => postTime(a)!.localeCompare(postTime(b)!));
        return (
          <Day key={d.toISOString()} date={d}>
            {mine.map((p) => {
              const proj = projects.find((x) => x.id === p.project_id);
              return (
                <button key={p.id} type="button" className="pl-week__post" onClick={() => onOpen(p.id)}>
                  <span className="pl-week__time">{proj && <ProjectDot accent={proj.accent} />}{timeFmt.format(new Date(postTime(p)!))}</span>
                  <span className="pl-week__hook">{p.hook}</span>
                  <StageLabel stage={p.stage} />
                </button>
              );
            })}
          </Day>
        );
      })}
    </div>
  );
}

/** The same week, faded, for the empty state. */
export function CalendarGhost() {
  const start = weekStart(new Date());
  return (
    <div className="pl-week">
      {Array.from({ length: 7 }, (_, i) => {
        const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
        return (
          <Day key={i} date={d}>
            {i % 2 === 0 && <Ghost h={56} />}
            {i === 2 && <Ghost h={40} />}
          </Day>
        );
      })}
    </div>
  );
}
