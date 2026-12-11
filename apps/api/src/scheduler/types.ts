import type { PostMetrics } from "@postline/shared";

// Every scheduler (Buffer, Postiz, later our own direct posting) implements this.
// The cron and the Unschedule route only talk to this interface.

export interface ScheduleInput {
  channelId: string;
  text: string;
  /** Public URLs (signed R2 links) of images or a video. */
  mediaUrls: string[];
  firstComment?: string;
  /** ISO UTC. Omitted means "next free slot in the scheduler's queue". */
  dueAt?: string;
}

export type RemoteStatus =
  | { state: "scheduled"; dueAt: string | null }
  | { state: "sent"; sentAt: string; url: string | null }
  | { state: "error"; message: string }
  | { state: "missing" };

export interface SchedulerChannel {
  id: string;
  platform: string;
  name: string;
  connected: boolean;
}

export interface Scheduler {
  readonly name: "buffer" | "postiz";
  channels(): Promise<SchedulerChannel[]>;
  schedule(input: ScheduleInput): Promise<{ id: string; dueAt: string | null }>;
  status(id: string): Promise<RemoteStatus>;
  unschedule(id: string): Promise<void>;
  /** How a sent post did, or null when the scheduler has no numbers for it (yet). Read only. */
  metrics(id: string): Promise<PostMetrics | null>;
}

export type { PostMetrics };
