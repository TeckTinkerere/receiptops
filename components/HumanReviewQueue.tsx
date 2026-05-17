import type { HumanReviewItem } from "../lib/types";

export function HumanReviewQueue({
  items,
  onApprove,
  onDismiss
}: {
  items: HumanReviewItem[];
  onApprove: (item: HumanReviewItem) => void;
  onDismiss: (item: HumanReviewItem) => void;
}) {
  return (
    <section className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm">
      <div className="mb-4">
        <h2 className="font-display text-2xl font-semibold">Human Review Queue</h2>
        <p className="text-sm text-muted">Uncertain, sensitive, and approval-held actions land here.</p>
      </div>
      {items.length === 0 ? (
        <div className="rounded-lg border border-dashed border-borderWarm p-6 text-sm text-muted">No review cards yet.</div>
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <article key={item.id} className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-ink">{item.taskTitle}</h3>
                  <p className="mt-1 max-w-2xl text-sm font-bold text-ink">{item.reason}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {item.emotionSignal ? <span className="rounded-md bg-[var(--amber-bg)] px-2 py-1 text-xs font-bold text-amberDark">{item.emotionSignal}</span> : null}
                  <span className="rounded-md bg-[var(--red-bg)] px-2 py-1 text-xs font-bold text-[var(--red)]">{item.reputationRisk} rep risk</span>
                  <span className="rounded-md bg-white px-2 py-1 text-xs font-bold text-muted">{item.status}</span>
                </div>
              </div>
              <p className="mt-3 text-sm text-muted">{item.suggestedAction}</p>
              {item.draftResponse ? <p className="mt-3 rounded-lg bg-white p-3 text-sm text-muted">{item.draftResponse}</p> : null}
              <div className="mt-4 flex gap-2">
                <button className="rounded-lg bg-amber px-3 py-2 text-sm font-bold text-white disabled:opacity-50" disabled={item.status !== "Pending"} onClick={() => onApprove(item)} type="button">
                  Approve
                </button>
                <button className="rounded-lg border border-borderWarm px-3 py-2 text-sm font-bold text-muted disabled:opacity-50" disabled={item.status !== "Pending"} onClick={() => onDismiss(item)} type="button">
                  Dismiss
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
