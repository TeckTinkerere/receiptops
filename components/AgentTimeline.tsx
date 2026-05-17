import type { ActivityEvent } from "../lib/types";

function statusMark(status: ActivityEvent["status"]) {
  if (status === "done") return "✓";
  if (status === "running") return "•";
  if (status === "error") return "!";
  return "·";
}

export function AgentTimeline({ events, isRunning }: { events: ActivityEvent[]; isRunning: boolean }) {
  const visibleEvents = events.length ? events : [];

  return (
    <section className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold">Agent Activity</h2>
          <p className="text-sm text-muted">{isRunning ? "Timeline is processing sequentially." : "Run the agent to see the audit path."}</p>
        </div>
        <span className={`h-3 w-3 rounded-full ${isRunning ? "animate-pulse bg-amber" : "bg-[#D7D0C4]"}`} />
      </div>
      <div className="thin-scrollbar max-h-[440px] space-y-2 overflow-auto pr-1">
        {visibleEvents.length === 0 ? (
          <div className="rounded-lg border border-dashed border-borderWarm p-6 text-sm text-muted">Waiting for the first task context.</div>
        ) : (
          visibleEvents.map((event) => (
            <div
              key={event.id}
              className={`flex items-center gap-3 rounded-lg border px-3 py-2 text-sm transition ${
                event.status === "running"
                  ? "border-amber bg-[var(--amber-bg)] text-ink"
                  : event.status === "done"
                    ? "border-[#D8EAD9] bg-[var(--green-bg)] text-[var(--green)]"
                    : "border-borderWarm bg-[#FBFAF6] text-muted opacity-70"
              }`}
            >
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current font-mono text-xs">{statusMark(event.status)}</span>
              <div className="min-w-0">
                <div className="font-mono text-[11px] uppercase tracking-[0.12em]">{event.taskId}</div>
                <div className="truncate font-semibold">{event.label}</div>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
