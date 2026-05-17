import type { RuleCorrection } from "../lib/types";

export function HumanCorrections({ corrections, onSaveRule }: { corrections: RuleCorrection[]; onSaveRule: (correction: RuleCorrection) => void }) {
  return (
    <section className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm">
      <div className="mb-4">
        <h2 className="font-display text-2xl font-semibold">Policy Suggestions</h2>
        <p className="text-sm text-muted">Human corrections become lightweight SOP updates.</p>
      </div>
      {corrections.length === 0 ? (
        <div className="rounded-lg border border-dashed border-borderWarm p-6 text-sm text-muted">Correction feedback will appear here after a receipt is reviewed.</div>
      ) : (
        <div className="space-y-3">
          {corrections.map((correction, index) => (
            <article key={`${correction.taskId}-${correction.timestamp}-${index}`} className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-[var(--amber-bg)] px-2 py-1 text-xs font-bold text-amberDark">{correction.feedback}</span>
                <span className="font-mono text-xs text-muted">{correction.taskId}</span>
              </div>
              <p className="mt-2 text-sm text-muted">{correction.suggested}</p>
              <button className="mt-3 rounded-lg border border-amber px-3 py-2 text-sm font-bold text-amberDark" onClick={() => onSaveRule(correction)} type="button">
                Save as SOP rule
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
