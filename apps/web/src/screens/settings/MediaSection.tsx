import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { MEDIA_STOP_AT, type MediaStopAt } from "@postline/shared";
import { EmptyState, FoldRow, Segmented, SettingGroup, SkLines, UsageMeter, toast } from "../../components/ui";
import { api, type MediaUsage } from "../../lib/api";

const KEY = ["media-usage"];

/** Bytes in the units R2 bills in (decimal GB), short. */
export function fmtBytes(n: number): string {
  if (n >= 1e9) return `${(n / 1e9).toFixed(n >= 1e10 ? 0 : 1)} GB`;
  if (n >= 1e6) return `${Math.round(n / 1e6)} MB`;
  if (n >= 1e3) return `${Math.round(n / 1e3)} KB`;
  return `${n} B`;
}
const fmtCount = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(n % 1e6 ? 1 : 0)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}k` : n.toLocaleString());

/** Settings > Media: what images and video use of R2's free tier, and where Postline stops. */
export function MediaSection() {
  const qc = useQueryClient();
  const usage = useQuery({ queryKey: KEY, queryFn: api.mediaUsage });
  const save = useMutation({
    mutationFn: api.saveMediaStopAt,
    onMutate: async (stopAt) => {
      await qc.cancelQueries({ queryKey: KEY });
      const prev = qc.getQueryData<MediaUsage>(KEY);
      if (prev) qc.setQueryData<MediaUsage>(KEY, { ...prev, stopAt });
      return { prev };
    },
    onSuccess: (d) => { qc.setQueryData(KEY, d); toast(`Media stops at ${d.stopAt}% of the free tier`); },
    onError: (e, _v, ctx) => { if (ctx?.prev) qc.setQueryData(KEY, ctx.prev); toast(e.message, { error: true }); },
  });
  const u = usage.data;

  return (
    <section className="pl-glasscard pl-setsec" id="media" aria-labelledby="set-media">
      <div className="pl-setsec__head"><h2 id="set-media">Media</h2></div>
      {usage.isPending ? (
        <SkLines n={3} h={36} />
      ) : !u ? (
        <EmptyState title="Couldn't load media use">Reload the page to try again.</EmptyState>
      ) : (
        <>
          {!u.on && (
            <EmptyState title="Media storage is off">
              Pipelines can't save images or video yet. Turn on R2 in Cloudflare and bind a bucket as MEDIA (docs/SETUP.md, media storage). Postline then keeps itself inside the free tier.
            </EmptyState>
          )}
          <p className="pl-setsec__note">
            {fmtBytes(u.storage.used)} stored in {u.files} {u.files === 1 ? "file" : "files"}. Uploads stop at {u.stopAt}% of R2's free tier, so media stays free.
          </p>
          <UsageMeter label="Storage" used={u.storage.used} limit={u.storage.limit} format={fmtBytes} hint={`Free tier: ${fmtBytes(u.storage.free)}`} />
          <UsageMeter label="Uploads this month" used={u.classA.used} limit={u.classA.limit} format={fmtCount} hint={`Free tier: ${fmtCount(u.classA.free)} writes a month`} />
          <UsageMeter label="Reads this month" used={u.classB.used} limit={u.classB.limit} format={fmtCount} hint={`Free tier: ${fmtCount(u.classB.free)} reads a month`} />
          <SettingGroup title="Stop at" hint="Share of the free tier media may use">
            <Segmented<MediaStopAt>
              label="Stop at"
              value={u.stopAt}
              options={MEDIA_STOP_AT.map((n) => ({ value: n, label: `${n}%` }))}
              onChange={(v) => save.mutate(v)}
            />
          </SettingGroup>
          <FoldRow label="How the limit works">
            <ul className="pl-agents__rules">
              <li>Every upload and every read is counted before it reaches storage</li>
              <li>At the limit, uploads are refused and pipelines keep the post without the file</li>
              <li>Files on posted or archived posts are deleted after 30 days; your scheduler keeps its copy</li>
              <li>Counts reset on the 1st of each month (UTC)</li>
            </ul>
          </FoldRow>
        </>
      )}
    </section>
  );
}
