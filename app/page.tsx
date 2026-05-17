import Link from "next/link";
import { ProductNav } from "../components/ProductNav";

const useCases = [
  {
    href: "/cockpit",
    title: "Run The Ops Agent",
    eyebrow: "Live workflow",
    body: "Process five operational tasks, watch the agent reason through risk, and see records update only when policy allows.",
    action: "Open cockpit"
  },
  {
    href: "/receipts",
    title: "Read Proof Receipts",
    eyebrow: "Audit trail",
    body: "See how each AI decision becomes a receipt with evidence, SOP rule, confidence, before/after state, hash, and rollback.",
    action: "Inspect receipts"
  },
  {
    href: "/review",
    title: "Handle Human Review",
    eyebrow: "Escalation",
    body: "Understand what gets held, why the agent refused to act, and how operators approve, dismiss, or override safely.",
    action: "Review handoff"
  },
  {
    href: "/policy",
    title: "Train SOP Rules",
    eyebrow: "Operator control",
    body: "Edit business policy, preview decision changes, and turn human corrections into new operating rules.",
    action: "Tune policy"
  },
  {
    href: "/impact",
    title: "Explain The Business Case",
    eyebrow: "Buyer story",
    body: "Translate the demo into saved time, avoided risk, compliance proof, and why an ops manager would pay.",
    action: "Show impact"
  }
];

const livePreviewTasks = [
  ["Refund request", "Drafted", "Manager override"],
  ["Store hours", "Executed", "Rollback ready"],
  ["Double charge", "Escalated", "Human required"]
];

const trustLoop = [
  ["See the work", "Tasks arrive from support, merchant ops, QA, vendor onboarding, and cases."],
  ["Set the mode", "Choose Autopilot, Approval-First, or Manual before the agent touches records."],
  ["Inspect the receipt", "Every decision carries evidence, SOP, risk, confidence, and before/after state."],
  ["Improve policy", "Human corrections become rule suggestions your ops team can save."]
];

export default function OverviewPage() {
  return (
    <main className="min-h-screen">
      <ProductNav />
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.92fr)_minmax(480px,1.08fr)]">
          <div className="rounded-lg border border-borderWarm bg-card p-6 shadow-sm md:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amberDark">AI ops trust layer</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.02] text-ink md:text-7xl">
              AI agents can do the work.
              <span className="block">ReceiptOps proves what they did.</span>
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-muted">
              Run repetitive ops tasks, leave proof receipts, hold risky actions for humans, and roll back the work when something needs correction.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/cockpit" className="rounded-lg bg-amber px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amberDark">
                Start live demo
              </Link>
              <Link href="/receipts" className="rounded-lg border border-borderWarm bg-white px-5 py-3 text-sm font-bold text-muted transition hover:text-ink">
                See a proof receipt
              </Link>
            </div>
            <div className="mt-7 grid gap-3 sm:grid-cols-3">
              {[
                ["5", "demo tasks"],
                ["0", "API keys needed"],
                ["1", "rollback click"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-lg border border-borderWarm bg-[#FBFAF6] px-4 py-3">
                  <p className="font-display text-3xl font-semibold text-ink">{value}</p>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-muted">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="rounded-lg border border-[#2E2B25] bg-[#111110] p-4 text-[#FFFBEA] shadow-soft md:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#302D26] pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E8C47A]">Live cockpit preview</p>
                <h2 className="font-display text-2xl font-semibold">What the user sees first</h2>
              </div>
              <span className="rounded-md border border-[#57452C] bg-[#211B13] px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#E8C47A]">
                Mock agent ready
              </span>
            </div>

            <div className="mt-4 grid gap-4 xl:grid-cols-[minmax(0,0.92fr)_minmax(240px,0.68fr)]">
              <div className="space-y-3">
                {livePreviewTasks.map(([task, status, note]) => (
                  <div key={task} className="rounded-lg border border-[#3C382F] bg-[#1B1915] p-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-bold text-[#FFFBEA]">{task}</p>
                        <p className="mt-1 text-xs text-[#CFC3AB]">{note}</p>
                      </div>
                      <span className="rounded-md bg-[#FFFBEB] px-2 py-1 text-xs font-bold text-amberDark">{status}</span>
                    </div>
                    <div className="mt-3 flex gap-1">
                      <span className="h-1.5 flex-1 rounded-full bg-[#C17F24]" />
                      <span className="h-1.5 flex-1 rounded-full bg-[#E8C47A]" />
                      <span className="h-1.5 flex-1 rounded-full bg-[#57452C]" />
                    </div>
                  </div>
                ))}
              </div>

              <div className="receipt-paper perforated rounded-lg border border-[#5A4A2F] p-4 text-ink shadow-receipt">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-amberDark">Proof receipt</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">RCP-2024-0003</h3>
                <div className="mt-4 space-y-2 font-mono text-xs">
                  <div className="flex justify-between border-b border-dotted border-[#D8C99D] pb-2">
                    <span>Decision</span>
                    <span className="font-bold">EXECUTED</span>
                  </div>
                  <div className="flex justify-between border-b border-dotted border-[#D8C99D] pb-2">
                    <span>Confidence</span>
                    <span className="font-bold">91%</span>
                  </div>
                  <div className="flex justify-between border-b border-dotted border-[#D8C99D] pb-2">
                    <span>Before</span>
                    <span>$3.90</span>
                  </div>
                  <div className="flex justify-between">
                    <span>After</span>
                    <span>$4.50</span>
                  </div>
                </div>
                <Link href="/receipts" className="mt-4 inline-block rounded-lg bg-amber px-3 py-2 text-sm font-bold text-white hover:bg-amberDark">
                  Read receipt
                </Link>
              </div>
            </div>
          </aside>
        </div>

        <section className="mt-6 grid gap-4 lg:grid-cols-4">
          {trustLoop.map(([title, body], index) => (
            <div key={title} className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-amberDark">Step {index + 1}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-ink">{title}</h2>
              <p className="mt-2 text-sm text-muted">{body}</p>
            </div>
          ))}
        </section>

        <section className="mt-6">
          <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Choose a scenario</p>
              <h2 className="font-display text-3xl font-semibold text-ink">What do you want to show first?</h2>
            </div>
            <p className="max-w-xl text-sm text-muted">Each page explains one buyer-relevant use case instead of cramming the full story into one dashboard.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {useCases.map((item) => (
              <Link key={item.href} href={item.href} className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-amber hover:shadow-soft">
                <span className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-amberDark">{item.eyebrow}</span>
                <h3 className="mt-2 font-display text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-muted">{item.body}</p>
                <span className="mt-4 inline-block text-sm font-bold text-amberDark">{item.action}</span>
              </Link>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
