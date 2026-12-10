import { useParams } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { APP_NAME } from "@postline/shared";
import { BrandMark, Button, EmptyState, Icon, Sk } from "../components/ui";
import { api } from "../lib/api";
import "./Setup.css";
import "./Connect.css";

/**
 * The Allow screen of "Sign in with OAuth": an app (the Claude apps, Claude
 * Code) asks to run Postline as the owner's agent. Reached from
 * /oauth/authorize, behind the owner's login. Allow sends the browser back to
 * the app with a one-time code.
 */
export function Connect() {
  const { id = "" } = useParams();
  const req = useQuery({ queryKey: ["connect", id], queryFn: () => api.connectRequest(id), select: (d) => d.request, retry: false });
  const answer = useMutation({ mutationFn: api.answerConnect, onSuccess: ({ redirect }) => window.location.assign(redirect) });
  const r = req.data;

  return (
    <main className="pl-setup">
      <section className="pl-glasscard pl-setup__card" aria-live="polite">
        <div className="pl-setup__body">
          <div className="pl-setup__top">
            <BrandMark />
          </div>
          {req.isPending ? (
            <>
              <Sk w="80%" h={30} />
              <Sk h={14} />
              <Sk h={120} />
              <Sk h={42} />
            </>
          ) : !r ? (
            <EmptyState title="This link has expired">Go back to the app you were connecting and try again. Links work for 10 minutes.</EmptyState>
          ) : answer.isSuccess ? (
            <>
              <h1>{answer.variables.allow ? `${r.app} is connected` : "Not connected"}</h1>
              <p className="pl-setup__lead">Taking you back to {r.redirectHost}</p>
            </>
          ) : (
            <>
              <h1>Let {r.app} run {APP_NAME}?</h1>
              <p className="pl-setup__lead">It will work as your social media manager. Talk to it from your phone or computer and it changes things here.</p>
              <ul className="pl-connect__list">
                <li data-tone="ok"><Icon name="check" size={16} />Read what's waiting, edit drafts, add notes</li>
                <li data-tone="ok"><Icon name="check" size={16} />Start runs, change projects and pipelines</li>
                <li data-tone="no"><Icon name="lock" size={16} />Approve, schedule or post. That stays with you</li>
                <li data-tone="no"><Icon name="lock" size={16} />See keys or connect the scheduler</li>
              </ul>
              {r.local ? (
                <p className="pl-connect__warn"><Icon name="unsafe" size={16} />This sends access to a program on this computer ({r.redirectHost}). Allow only if you just started connecting from Claude Code or another app here.</p>
              ) : (
                <p className="pl-connect__to">Sends you back to <strong>{r.redirectHost}</strong></p>
              )}
              {answer.isError && <p className="pl-connect__warn" role="alert"><Icon name="alert" size={16} />{answer.error.message}</p>}
              <div className="pl-connect__actions">
                <Button variant="ghost" disabled={answer.isPending} onClick={() => answer.mutate({ id: r.id, allow: false })}>Cancel</Button>
                <Button variant="primary" icon="check" disabled={answer.isPending} onClick={() => answer.mutate({ id: r.id, allow: true })}>Allow</Button>
              </div>
              <p className="pl-connect__fine">Revoke it any time in Settings, Agents</p>
            </>
          )}
        </div>
      </section>
    </main>
  );
}
