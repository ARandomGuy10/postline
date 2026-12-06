// "Covered" means: every posting slot on a day holds a post. A channel is
// covered until the day before its first slot with nothing in it.
//
// Posts already in the scheduler sit on their own date. Approved posts have no
// date yet; they fill the earliest empty slots from today on, in order. A post
// in the scheduler without a known date (queued, not synced yet) fills the same
// way, before the approved ones.

export interface CoverageDay {
  date: string; // YYYY-MM-DD in the display timezone
  slots: number;
  scheduled: number; // slots filled by posts in the scheduler
  approved: number; // slots filled by approved posts waiting for the scheduler
}

export interface CoverageInput {
  /** Today's date (YYYY-MM-DD) in the display timezone. */
  today: string;
  horizonDays: number;
  slotsPerDay: number;
  /** One entry per post in the scheduler: its date (YYYY-MM-DD) or null if not known yet. */
  scheduledDates: (string | null)[];
  approvedCount: number;
}

export interface CoverageResult {
  days: CoverageDay[];
  /** Last day of the unbroken run of full days starting today, or null when today has a gap. */
  coveredUntil: string | null;
}

export function addDays(date: string, n: number): string {
  const d = new Date(`${date}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function computeCoverage(i: CoverageInput): CoverageResult {
  const slots = Math.max(1, i.slotsPerDay);
  const days: CoverageDay[] = Array.from({ length: i.horizonDays }, (_, k) => ({ date: addDays(i.today, k), slots, scheduled: 0, approved: 0 }));
  const byDate = new Map(days.map((d) => [d.date, d]));
  let undated = 0;
  for (const date of i.scheduledDates) {
    if (date === null) undated++;
    else {
      const day = byDate.get(date);
      // A day can hold more posts than slots; extra posts don't fill other days.
      if (day) day.scheduled = Math.min(slots, day.scheduled + 1);
    }
  }
  const fill = (n: number, key: "scheduled" | "approved") => {
    for (const day of days) {
      if (n <= 0) break;
      const free = slots - day.scheduled - day.approved;
      const take = Math.min(free, n);
      day[key] += take;
      n -= take;
    }
  };
  fill(undated, "scheduled");
  fill(i.approvedCount, "approved");
  let coveredUntil: string | null = null;
  for (const day of days) {
    if (day.scheduled + day.approved < day.slots) break;
    coveredUntil = day.date;
  }
  return { days, coveredUntil };
}
