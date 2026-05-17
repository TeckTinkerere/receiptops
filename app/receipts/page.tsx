import Link from "next/link";
import { ProductNav } from "../../components/ProductNav";
import { receiptCopy } from "../../lib/receiptCopy";
import { riskByTask, seedTasks, sopRules } from "../../lib/seedData";

type ReceiptTaskId = keyof typeof receiptCopy;

const featuredIds: ReceiptTaskId[] = ["TASK-003", "TASK-005", "TASK-001"];

const decisionByTask: Record<ReceiptTaskId, string> = {
  "TASK-001": "DRAFT_ONLY",
  "TASK-002": "EXECUTE",
  "TASK-003": "EXECUTE",
  "TASK-004": "HUMAN_REVIEW",
  "TASK-005": "ESCALATE"
};

const policyByTask: Record<ReceiptTaskId, string> = {
  "TASK-001": "Refund Policy",
  "TASK-002": "Store Hours Policy",
  "TASK-003": "Product Price Policy",
  "TASK-004": "Vendor Onboarding",
  "TASK-005": "Support Escalation"
};

const beforeAfterByTask: Record<ReceiptTaskId, [string, string]> = {
  "TASK-001": ["Refund status: None", "Refund status: Partial draft"],
  "TASK-002": ["Sat hours: 11AM-6PM", "Sat hours: 10AM-8PM"],
  "TASK-003": ["List price: $3.90", "List price: $4.50"],
  "TASK-004": ["Vendor status: Submitted", "Vendor status: Needs follow-up"],
  "TASK-005": ["Case status: New", "Case status: Escalated"]
};

function getTask(id: ReceiptTaskId) {
  const task = seedTasks.find((item) => item.id === id);
  if (!task) throw new Error(`Missing seed task ${id}`);
  return task;
}

export default function ReceiptsPage() {
  const featuredReceipts = featuredIds.map((id, index) => {
    const task = getTask(id);
    const copy = receiptCopy[id];
    const rule = sopRules.find((item) => item.title === policyByTask[id]);
    return {
      id,
      receiptId: `RCP-2024-000${index + 1}`,
      task,
      copy,
      risk: riskByTask[id],
      policy: rule?.text ?? "",
      decision: decisionByTask[id],
      beforeAfter: beforeAfterByTask[id]
    };
  });

  return (
    <main className="min-h-screen">
      <ProductNav />
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)]">
          <div className="rounded-lg border border-borderWarm bg-card p-6 shadow-sm md:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amberDark">Proof receipts</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-tight text-ink md:text-6xl">The receipt is the trust layer.</h1>
            <p className="mt-4 text-lg leading-8 text-muted">
              ReceiptOps turns every agent decision into a document an operator can read, share, audit, and reverse.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              {[
                ["Evidence", "What the agent observed"],
                ["Policy", "The SOP rule it applied"],
                ["Undo", "Rollback when action was safe"]
              ].map(([label, body]) => (
                <div key={label} className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
                  <h2 className="font-display text-xl font-semibold text-ink">{label}</h2>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </div>
              ))}
            </div>
            <Link href="/cockpit" className="mt-6 inline-block rounded-lg bg-amber px-5 py-3 text-sm font-bold text-white transition hover:bg-amberDark">
              Generate live receipts
            </Link>
          </div>

          <div className="receipt-paper perforated rounded-lg border border-borderWarm p-5 shadow-receipt">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">15-second operator read</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">What happened, why, and what changed.</h2>
            <div className="mt-5 space-y-3 font-mono text-xs text-ink">
              {[
                ["RCP ID", "Real document reference"],
                ["Decision stamp", "Executed, drafted, review, or escalated"],
                ["Risk dimensions", "Business, customer, financial, confidence"],
                ["Before / after tape", "The exact record mutation"],
                ["Rollback state", "Available, used, or blocked by policy"]
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between gap-4 border-b border-dotted border-[#D8C99D] pb-2">
                  <span>{label}</span>
                  <span className="text-right font-bold">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-3">
          {featuredReceipts.map((receipt) => (
            <article key={receipt.id} className="receipt-paper perforated rounded-lg border border-borderWarm p-5 shadow-receipt">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amberDark">{receipt.receiptId}</p>
                  <h2 className="mt-2 font-display text-2xl font-semibold leading-tight text-ink">{receipt.task.title}</h2>
                </div>
                <span className="stamp rounded-md border border-amber px-2 py-1 font-mono text-[11px] font-bold text-amberDark">{receipt.decision}</span>
              </div>

              <div className="mt-4 rounded-lg border-l-4 border-amber bg-white/70 p-3">
                <h3 className="font-bold text-ink">What Happened</h3>
                <p className="mt-1 text-sm text-muted">{receipt.copy.humanSummary}</p>
              </div>

              <div className="mt-4 grid gap-2 font-mono text-xs">
                <div className="flex justify-between border-b border-dotted border-[#D8C99D] pb-2">
                  <span>Confidence</span>
                  <span className="font-bold">{receipt.risk.confidence}%</span>
                </div>
                <div className="flex justify-between border-b border-dotted border-[#D8C99D] pb-2">
                  <span>Before</span>
                  <span className="text-right">{receipt.beforeAfter[0]}</span>
                </div>
                <div className="flex justify-between">
                  <span>After</span>
                  <span className="text-right font-bold">{receipt.beforeAfter[1]}</span>
                </div>
              </div>

              <blockquote className="mt-4 rounded-lg border border-borderWarm bg-white/70 p-3 text-sm text-muted">
                <span className="font-bold text-ink">Policy applied: </span>
                {receipt.policy}
              </blockquote>
            </article>
          ))}
        </section>
      </section>
    </main>
  );
}
