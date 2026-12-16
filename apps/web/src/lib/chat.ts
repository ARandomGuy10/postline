import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useLocation, useParams, useSearchParams } from "react-router";
import { api, type ChatJob, type ChatState } from "./api";
import { toast } from "../components/ui";

export const chatKey = ["chat"] as const;
const busy = (d?: ChatState) => !!d?.jobs.some((j) => j.status === "queued" || j.status === "running");

/** The chat. Every 2 seconds while Claude works on something, every 20 while it's open and idle. */
export const useChat = (enabled: boolean) =>
  useQuery({ queryKey: chatKey, queryFn: api.chat, enabled, refetchInterval: (q) => (busy(q.state.data) ? 2_000 : 20_000) });

/** Where the owner is, so Claude knows what "this post" or "here" means. */
export function useChatContext() {
  const { slug = "all" } = useParams();
  const { pathname } = useLocation();
  const [params] = useSearchParams();
  const screen = (pathname.split("/")[3] ?? "home").replace(/[^a-z-]/g, "") || "home";
  return { project: slug, screen, postId: params.get("post") ?? undefined };
}

/** Screen names in the composer, as the sidebar says them. */
export const SCREEN_LABEL: Record<string, string> = { home: "Home", ideas: "Ideas", library: "Library", make: "Recipes", review: "Review", plan: "Plan", learn: "Learn", settings: "Settings" };

/** Sends a request. It shows at once (optimistic) and the runner on the owner's computer picks it up. */
export function useAsk() {
  const qc = useQueryClient();
  const ctx = useChatContext();
  return useMutation({
    mutationFn: (text: string) => api.ask({ text, ...ctx, project: ctx.project === "all" ? undefined : ctx.project }),
    onMutate: async (text) => {
      await qc.cancelQueries({ queryKey: chatKey });
      const prev = qc.getQueryData<ChatState>(chatKey);
      const temp: ChatJob = {
        id: `temp-${Date.now()}`, projectId: null, screen: ctx.screen, postId: ctx.postId ?? null, text, status: "queued", activity: null, reply: null, next: [],
        error: null, createdAt: new Date().toISOString(), startedAt: null, finishedAt: null, actions: [],
      };
      qc.setQueryData<ChatState>(chatKey, (d) => ({ runner: d?.runner ?? { state: "online", lastSeen: null }, jobs: [...(d?.jobs ?? []), temp] }));
      return { prev };
    },
    onError: (e, _t, c) => {
      if (c?.prev) qc.setQueryData(chatKey, c.prev);
      toast(e.message, { error: true });
    },
    onSettled: () => qc.invalidateQueries({ queryKey: chatKey }),
  });
}

/** Undoes one change Claude made. Lists that might show it refresh. */
export function useUndoChat() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (actionId: string) => api.undoChat(actionId),
    onSuccess: () => {
      toast("Undone");
      for (const k of [chatKey, ["posts"], ["post"], ["projects"], ["notes"], ["today"]]) void qc.invalidateQueries({ queryKey: k });
    },
    onError: (e) => toast(e.message, { error: true }),
  });
}
