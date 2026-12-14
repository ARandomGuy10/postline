import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { DEFAULT_PARTS, type Parts, type Stage } from "@postline/shared";
import { api, type Post, type SetupState } from "./api";

export const keys = {
  projects: ["projects"] as const,
  today: (p?: string) => ["today", p ?? "all"] as const,
  activity: (p?: string) => ["activity", p ?? "all"] as const,
  studio: (p: string) => ["studio", p] as const,
  posts: (o: object) => ["posts", o] as const,
  post: (id: string) => ["post", id] as const,
  metrics: (o: object) => ["metrics", o] as const,
  learnings: (p?: string) => ["learnings", p ?? "all"] as const,
  runs: (p?: string) => ["runs", p ?? "all"] as const,
  accounts: (p?: string) => ["accounts", p ?? "all"] as const,
};

export const useProjects = () => useQuery({ queryKey: keys.projects, queryFn: api.projects, select: (d) => d.projects, staleTime: 60_000 });
export const useToday = (project?: string) => useQuery({ queryKey: keys.today(project), queryFn: () => api.today(project) });
export const useActivity = (project?: string) =>
  useQuery({ queryKey: keys.activity(project), queryFn: () => api.activity(project), refetchInterval: (q) => (q.state.data?.runs.length ? 20_000 : 60_000) });
export const useStudio = (project: string) => useQuery({ queryKey: keys.studio(project), queryFn: () => api.studio(project), enabled: !!project, refetchInterval: (q) => (q.state.data?.activeRun ? 20_000 : false) });
export const useAccounts = (project?: string) => useQuery({ queryKey: keys.accounts(project), queryFn: () => api.accounts(project), select: (d) => d.accounts, staleTime: 60_000 });
/** One run with its log. Refreshes every 3 seconds while the run is going. */
export const useRun = (id: string | null) =>
  useQuery({
    queryKey: ["runs", "one", id ?? ""],
    queryFn: () => api.run(id!),
    enabled: !!id,
    refetchInterval: (q) => (q.state.data && ["requested", "running"].includes(q.state.data.run.status) ? 3_000 : false),
  });

export const useRuns = (project?: string) => useQuery({ queryKey: keys.runs(project), queryFn: () => api.runs(project), select: (d) => d.runs });

export function usePosts(o: { project?: string; stage?: string; q?: string; page?: number; pageSize?: number }, enabled = true) {
  return useQuery({ queryKey: keys.posts(o), queryFn: () => api.posts(o), placeholderData: (prev) => prev, enabled });
}

/** How posted posts did, with totals. The outbox refreshes the numbers hourly at most, so this can be cached a while. */
export const useMetrics = (o: { project?: string; from?: string; to?: string }) =>
  useQuery({ queryKey: keys.metrics(o), queryFn: () => api.metrics(o), staleTime: 5 * 60_000, placeholderData: (prev) => prev });

/** What the weekly review learned. Written once a week, so cached a while. */
export const useLearnings = (project?: string) =>
  useQuery({ queryKey: keys.learnings(project), queryFn: () => api.learnings(project), staleTime: 10 * 60_000 });

export const usePost = (id: string | null) =>
  useQuery({ queryKey: keys.post(id ?? ""), queryFn: () => api.post(id!), enabled: !!id });

/** Moves a post between stages. Lists drop the post at once; on error it comes back. */
export function useTransition() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { post: Post; to: Stage; note?: string }) => api.transition(v.post.id, { to: v.to, version: v.post.version, note: v.note }),
    onMutate: async (v) => {
      await qc.cancelQueries({ queryKey: ["posts"] });
      const snapshot = qc.getQueriesData<{ posts: Post[]; total: number }>({ queryKey: ["posts"] });
      for (const [key, data] of snapshot) {
        if (!data) continue;
        const has = data.posts.some((p) => p.id === v.post.id);
        if (has) qc.setQueryData(key, { ...data, posts: data.posts.map((p) => (p.id === v.post.id ? { ...p, stage: v.to } : p)) });
      }
      return { snapshot };
    },
    onError: (_e, _v, ctx) => ctx?.snapshot.forEach(([key, data]) => qc.setQueryData(key, data)),
    onSettled: (_d, _e, v) => {
      void qc.invalidateQueries({ queryKey: ["posts"] });
      void qc.invalidateQueries({ queryKey: keys.post(v.post.id) });
      void qc.invalidateQueries({ queryKey: ["today"] });
      void qc.invalidateQueries({ queryKey: ["studio"] });
      void qc.invalidateQueries({ queryKey: ["activity"] });
    },
  });
}

export function useEditPost() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { id: string; version: number; hook?: string; body?: string; altText?: string | null; accountId?: string | null }) => {
      const { id, ...body } = v;
      return api.edit(id, body);
    },
    onSuccess: (d) => {
      qc.setQueryData(keys.post(d.post.id), (old: Awaited<ReturnType<typeof api.post>> | undefined) => (old ? { ...old, post: d.post } : old));
      void qc.invalidateQueries({ queryKey: ["posts"] });
    },
  });
}

export function useStartRun() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.startRun,
    onSettled: () => {
      void qc.invalidateQueries({ queryKey: ["runs"] });
      void qc.invalidateQueries({ queryKey: ["studio"] });
      void qc.invalidateQueries({ queryKey: ["activity"] });
    },
  });
}

export function useRetryRun() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: api.retryRun,
    onSettled: () => {
      for (const key of [["runs"], ["studio"], ["activity"], ["today"]]) void qc.invalidateQueries({ queryKey: key });
    },
  });
}

export function useSavePipeline() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: Parameters<typeof api.savePipeline>[1] & { id: string }) => {
      const { id, ...body } = v;
      return api.savePipeline(id, body);
    },
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: ["pipeline-versions"] });
      void qc.invalidateQueries({ queryKey: keys.projects });
      void qc.invalidateQueries({ queryKey: ["studio"] });
    },
  });
}

export function useCreatePipeline() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: Parameters<typeof api.createPipeline>[1] & { id: string }) => {
      const { id, ...body } = v;
      return api.createPipeline(id, body);
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: keys.projects }),
  });
}

export const usePipelineVersions = (id: string, pipelineId: string) =>
  useQuery({ queryKey: ["pipeline-versions", id, pipelineId], queryFn: () => api.pipelineVersions(id, pipelineId) });

export function useRestorePipelineVersion() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { id: string; pipelineId: string; versionId: string }) => api.restorePipelineVersion(v.id, v.pipelineId, v.versionId),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: keys.projects });
      void qc.invalidateQueries({ queryKey: ["studio"] });
      void qc.invalidateQueries({ queryKey: ["pipeline-versions"] });
    },
  });
}

export function useDeletePipeline() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (v: { id: string; pipelineId: string }) => api.deletePipeline(v.id, v.pipelineId),
    onSuccess: () => {
      void qc.invalidateQueries({ queryKey: keys.projects });
      void qc.invalidateQueries({ queryKey: ["studio"] });
    },
  });
}

export const useSetup = () => useQuery({ queryKey: ["setup"], queryFn: api.setup, staleTime: 60_000 });
/** Which parts of the journey have a tab. Everything is on until the setup answer loads. */
export function useParts(): Parts {
  return useSetup().data?.workspace.parts ?? DEFAULT_PARTS;
}
/** Switch one part on or off, showing the change at once and rolling back if the save fails. */
export function useSetPart() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (patch: Partial<Parts>) => api.updateWorkspace({ parts: patch }),
    onMutate: async (patch) => {
      await qc.cancelQueries({ queryKey: ["setup"] });
      const before = qc.getQueryData<SetupState>(["setup"]);
      if (before) qc.setQueryData<SetupState>(["setup"], { ...before, workspace: { ...before.workspace, parts: { ...before.workspace.parts, ...patch } } });
      return { before };
    },
    onError: (_e, _v, ctx) => { if (ctx?.before) qc.setQueryData(["setup"], ctx.before); },
    onSettled: () => void qc.invalidateQueries({ queryKey: ["setup"] }),
  });
}
/** Built-in and the owner's skills, for the step Skills picker. */
export const useSkills = () => useQuery({ queryKey: ["skills"], queryFn: api.skills, select: (d) => d.skills, staleTime: 60_000 });
export function useAddSkill() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: api.addSkill, onSuccess: (_d, v) => { if (!v.preview) void qc.invalidateQueries({ queryKey: ["skills"] }); } });
}
export function useDeleteSkill() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: api.deleteSkill, onSettled: () => void qc.invalidateQueries({ queryKey: ["skills"] }) });
}
export const useConfig = () => useQuery({ queryKey: ["config"], queryFn: api.config, staleTime: 60_000 });

/** A setup or settings write. Everything derived from setup is refetched after it. */
export function useSetupMutation<V, R>(fn: (v: V) => Promise<R>) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: fn,
    onSettled: () => {
      for (const key of [["setup"], ["config"], keys.projects, ["accounts"], ["today"]]) void qc.invalidateQueries({ queryKey: key });
    },
  });
}
