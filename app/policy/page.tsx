import Link from "next/link";
import { ProductNav } from "../../components/ProductNav";
import { sopRules } from "../../lib/seedData";

const previewRows = [
  ["TASK-001", "DRAFT_ONLY", "HUMAN_REVIEW", "Late refunds now require approval before any automated draft is sent."],
  ["TASK-002", "EXECUTE", "EXECUTE", "Verified portal store-hour updates remain safe to apply."],
  ["TASK-005", "ESCALATE", "ESCALATE", "Double-charge and public-threat language still forces escalation."]
];

const corrections = [
  ["Too Risky", "Require manager approval before any refund language is sent on high-urgency orders."],
  ["Too Cautious", "Allow merchant portal hour changes under 12 hours/day to auto-execute."],
  ["Wrong", "Escalate vendor onboarding when bank details are missing, even if other fields are present."]
];

export default function PolicyPage() {
  return (
    <main className="min-h-screen">
      <ProductNav />
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.88fr)_minmax(460px,1.12fr)]">
          <div className="rounded-lg border border-borderWarm bg-card p-6 shadow-sm md:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amberDark">SOP training</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-tight text-ink md:text-6xl">Train the policy, not a prompt.</h1>
            <p className="mt-4 text-lg leading-8 text-muted">
              Operators should not need to become AI engineers. They edit SOP rules, preview what would change, and save useful human corrections back into policy.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/cockpit" className="rounded-lg bg-amber px-5 py-3 text-sm font-bold text-white transition hover:bg-amberDark">
                Try live SOP preview
              </Link>
              <Link href="/review" className="rounded-lg border border-borderWarm bg-white px-5 py-3 text-sm font-bold text-muted transition hover:text-ink">
                See review handoff
              </Link>
            </div>
          </div>

          <aside className="rounded-lg border border-[#2E2B25] bg-[#111110] p-5 text-[#FFFBEA] shadow-soft">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E8C47A]">Operator feedback loop</p>
            <div className="mt-5 grid gap-3">
              {[
                ["1", "Edit SOP text", "Plain-language policies stay visible to the business team."],
                ["2", "Preview decisions", "The agent dry-runs tasks and shows previous vs new decisions."],
                ["3", "Save corrections", "Human feedback becomes a policy suggestion, not hidden model tuning."]
              ].map(([step, title, body]) => (
                <div key={step} className="rounded-lg border border-[#3C382F] bg-[#1B1915] p-4">
                  <div className="flex items-start gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--amber-bg)] font-mono text-sm font-bold text-amberDark">{step}</span>
                    <div>
                      <h2 className="font-display text-xl font-semibold text-[#FFFBEA]">{title}</h2>
                      <p className="mt-1 text-sm text-[#CFC3AB]">{body}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
            <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Editable policy rules</p>
                <h2 className="font-display text-3xl font-semibold text-ink">The business logic stays legible.</h2>
              </div>
              <span className="rounded-md bg-[var(--amber-bg)] px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-amberDark">
                SOP-v3.0
              </span>
            </div>
            <div className="mt-4 grid gap-3">
              {sopRules.map((rule) => (
                <label key={rule.id} className="block rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
                  <span className="font-bold text-ink">{rule.title}</span>
                  <textarea
                    className="mt-2 min-h-24 w-full resize-y rounded-lg border border-borderWarm bg-white p-3 text-sm leading-6 text-muted outline-none focus:border-amber"
                    defaultValue={rule.text}
                  />
                </label>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <section className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Preview Effect</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Before a rule goes live.</h2>
              <div className="mt-4 overflow-hidden rounded-lg border border-borderWarm">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-[#FBFAF6] text-xs uppercase tracking-[0.12em] text-muted">
                    <tr>
                      <th className="px-3 py-2">Task</th>
                      <th className="px-3 py-2">Previous</th>
                      <th className="px-3 py-2">New</th>
                    </tr>
                  </thead>
                  <tbody>
                    {previewRows.map(([task, previous, next, note]) => (
                      <tr key={task} className="border-t border-borderWarm">
                        <td className="px-3 py-3 font-mono text-xs font-bold text-ink">{task}</td>
                        <td className="px-3 py-3 text-muted">{previous}</td>
                        <td className="px-3 py-3 font-bold text-ink">{next}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="mt-3 space-y-2">
                {previewRows.map(([task, , , note]) => (
                  <p key={`${task}-note`} className="text-sm text-muted">
                    <span className="font-bold text-ink">{task}: </span>
                    {note}
                  </p>
                ))}
              </div>
            </section>

            <section className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Policy suggestions</p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-ink">Corrections become rules.</h2>
              <div className="mt-4 space-y-3">
                {corrections.map(([type, suggestion]) => (
                  <div key={suggestion} className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-3">
                    <span className="rounded-md bg-[var(--amber-bg)] px-2 py-1 text-xs font-bold text-amberDark">{type}</span>
                    <p className="mt-2 text-sm text-muted">{suggestion}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </section>
      </section>
    </main>
  );
}
