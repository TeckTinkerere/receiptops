import type { Metrics } from "../lib/types";

export function BusinessImpact({ metrics, visible }: { metrics: Metrics; visible: boolean }) {
  if (!visible) return null;
  const total = Math.max(metrics.tasksProcessed, 1);
  const segments = [
    { label: "Executed", value: metrics.breakdown.executed, color: "bg-[var(--green)]" },
    { label: "Drafted", value: metrics.breakdown.drafted, color: "bg-[var(--blue)]" },
    { label: "Review", value: metrics.breakdown.reviewed, color: "bg-amber" },
    { label: "Escalated", value: metrics.breakdown.escalated, color: "bg-[var(--red)]" }
  ];

  return (
    <section className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
      <h2 className="font-display text-2xl font-semibold">Business Impact</h2>
      <div className="mt-4 space-y-2 text-muted">
        <p>The agent handled {metrics.tasksProcessed} tasks that would have taken an estimated {metrics.timeSavedMinutes} minutes manually.</p>
        <p>
          {metrics.breakdown.executed + metrics.breakdown.drafted} actions were executed or drafted and documented.{" "}
          {metrics.breakdown.reviewed + metrics.breakdown.escalated} were held for review rather than risk a mistake.
        </p>
        <p>All {metrics.tasksProcessed} decisions are backed by a receipt you can read, share, and reverse.</p>
      </div>
      <div className="mt-5 overflow-hidden rounded-lg border border-borderWarm bg-[#F4F0E8]">
        <div className="flex h-5">
          {segments.map((segment) => (
            <div key={segment.label} className={`${segment.color}`} style={{ width: `${(segment.value / total) * 100}%` }} title={`${segment.label}: ${segment.value}`} />
          ))}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-[0.12em] text-muted">
        {segments.map((segment) => (
          <span key={segment.label}>{segment.label}: {segment.value}</span>
        ))}
      </div>
    </section>
  );
}
