import Link from "next/link";
import { ProductNav } from "../../components/ProductNav";
import { receiptCopy } from "../../lib/receiptCopy";
import { riskByTask, seedTasks, signalByTask } from "../../lib/seedData";

const reviewIds = ["TASK-004", "TASK-005"] as const;

const reviewReasons = {
  "TASK-004": "Required onboarding fields are missing, so approval would bypass financial compliance checks.",
  "TASK-005": "A payment dispute and public complaint threat both require a human operator before any financial action."
};

const operatorMoves = [
  ["Approve", "Apply the recommended action when a human has checked the receipt."],
  ["Dismiss", "Close the recommendation without changing the business record."],
  ["Override", "Manager-only path for exceptions such as a full refund request."]
];

export default function ReviewPage() {
  const reviewCases = reviewIds.map((id) => {
    const task = seedTasks.find((item) => item.id === id);
    if (!task) throw new Error(`Missing seed task ${id}`);
    return {
      id,
      task,
      copy: receiptCopy[id],
      risk: riskByTask[id],
      signal: signalByTask[id],
      reason: reviewReasons[id]
    };
  });

  return (
    <main className="min-h-screen">
      <ProductNav />
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(420px,1.08fr)]">
          <div className="rounded-lg border border-borderWarm bg-card p-6 shadow-sm md:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amberDark">Human review</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-tight text-ink md:text-6xl">The agent should know when to stop.</h1>
            <p className="mt-4 text-lg leading-8 text-muted">
              ReceiptOps makes escalation explicit. Risky work arrives with a reason, draft response, emotion signal, reputation risk, and an operator-ready next step.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/cockpit" className="rounded-lg bg-amber px-5 py-3 text-sm font-bold text-white transition hover:bg-amberDark">
                Try the review queue
              </Link>
              <Link href="/policy" className="rounded-lg border border-borderWarm bg-white px-5 py-3 text-sm font-bold text-muted transition hover:text-ink">
                See policy controls
              </Link>
            </div>
          </div>

          <aside className="rounded-lg border border-[#2E2B25] bg-[#111110] p-5 text-[#FFFBEA] shadow-soft">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E8C47A]">Approval modes</p>
            <div className="mt-5 grid gap-3">
              {[
                ["Autopilot", "Low-risk work executes. Anything uncertain moves to review."],
                ["Approval-First", "The agent prepares receipts, but execution waits for a person."],
                ["Manual", "The agent analyzes and drafts. No records change automatically."]
              ].map(([mode, body]) => (
                <div key={mode} className="rounded-lg border border-[#3C382F] bg-[#1B1915] p-4">
                  <h2 className="font-display text-xl font-semibold">{mode}</h2>
                  <p className="mt-1 text-sm text-[#CFC3AB]">{body}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-2">
          {reviewCases.map((item) => (
            <article key={item.id} className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amberDark">{item.id}</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-ink">{item.task.title}</h2>
                  <p className="mt-1 text-sm text-muted">{item.task.description}</p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md bg-[var(--red-bg)] px-2 py-1 text-xs font-bold text-[var(--red)]">{item.signal.emotion}</span>
                  <span className="rounded-md bg-[var(--amber-bg)] px-2 py-1 text-xs font-bold text-amberDark">{item.signal.reputationRisk} rep risk</span>
                </div>
              </div>

              <div className="mt-4 rounded-lg border-l-4 border-amber bg-[#FBFAF6] p-4">
                <h3 className="font-bold text-ink">Why I Did Not Act</h3>
                <p className="mt-1 text-sm text-muted">{item.copy.whyNotActed}</p>
              </div>

              <div className="mt-4 grid gap-3 md:grid-cols-3">
                {[
                  ["Business", item.risk.businessImpact],
                  ["Customer", item.risk.customerSensitivity],
                  ["Financial", item.risk.financialRisk]
                ].map(([label, score]) => (
                  <div key={label} className="rounded-lg border border-borderWarm bg-white p-3">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-muted">{label}</p>
                    <p className="font-display text-3xl font-semibold text-ink">{score}</p>
                  </div>
                ))}
              </div>

              {item.copy.draftResponse ? (
                <div className="mt-4 rounded-lg border border-borderWarm bg-[#FFFEF5] p-4">
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amberDark">Draft response</p>
                  <p className="mt-2 text-sm text-muted">{item.copy.draftResponse}</p>
                </div>
              ) : null}
            </article>
          ))}
        </section>

        <section className="mt-6 rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Operator moves</p>
              <h2 className="font-display text-3xl font-semibold text-ink">Review work should be fast, not mysterious.</h2>
            </div>
            <Link href="/cockpit" className="rounded-lg border border-borderWarm bg-white px-4 py-2 text-sm font-bold text-muted transition hover:text-ink">
              Open live controls
            </Link>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {operatorMoves.map(([move, body]) => (
              <div key={move} className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
                <h3 className="font-display text-xl font-semibold text-ink">{move}</h3>
                <p className="mt-1 text-sm text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
