import { EmptyState } from "../components/ui";

/** Screens that arrive in a later milestone. */
export function Placeholder({ title, milestone, what }: { title: string; milestone: number; what: string }) {
  return (
    <div className="pl-page">
      <EmptyState title={title}>{what} This screen arrives with milestone {milestone}.</EmptyState>
    </div>
  );
}
