import Link from "next/link";
import { ProductNav } from "../../components/ProductNav";

const valueProps = [
  ["Ops managers", "Automate repetitive work without losing the audit trail they need in Monday standups."],
  ["Compliance teams", "Receive structured receipts instead of screenshots, inbox searches, and reconstructed stories."],
  ["Support leads", "Escalate angry or financial-risk cases faster while still giving agents useful drafts."],
  ["Founders", "Show judges and buyers a category: accountability for AI work, not another automation toy."]
];

const businessOutcomes = [
  ["42 min", "manual work avoided in the five-task demo"],
  ["5", "decisions backed by receipts"],
  ["2", "risky actions escalated before damage"],
  ["0", "API keys required for a reliable demo"]
];

const expansionPaths = [
  ["Connectors", "Zendesk, Shopify, Airtable, Notion, Slack, ERP exports, and internal admin tools."],
  ["Controls", "Team roles, manager approvals, receipt sharing, retention rules, and policy versioning."],
  ["Analytics", "Risk trends, override rates, time saved, complaint prevention, and SOP drift detection."]
];

export default function ImpactPage() {
  return (
    <main className="min-h-screen">
      <ProductNav />
      <section className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-12">
        <div className="grid gap-5 lg:grid-cols-[minmax(0,0.9fr)_minmax(440px,1.1fr)]">
          <div className="rounded-lg border border-borderWarm bg-card p-6 shadow-sm md:p-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amberDark">Business case</p>
            <h1 className="mt-3 font-display text-5xl font-bold leading-tight text-ink md:text-6xl">The buyer is not paying for AI. They are paying for accountable work.</h1>
            <p className="mt-4 text-lg leading-8 text-muted">
              ReceiptOps gives operations teams the missing trust layer: every agent action is explained, filed, and reversible.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/cockpit" className="rounded-lg bg-amber px-5 py-3 text-sm font-bold text-white transition hover:bg-amberDark">
                Run the proof loop
              </Link>
              <Link href="/receipts" className="rounded-lg border border-borderWarm bg-white px-5 py-3 text-sm font-bold text-muted transition hover:text-ink">
                Show receipts
              </Link>
            </div>
          </div>

          <aside className="rounded-lg border border-[#2E2B25] bg-[#111110] p-5 text-[#FFFBEA] shadow-soft">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E8C47A]">Judge-ready answer</p>
            <blockquote className="mt-4 font-display text-3xl font-semibold leading-tight">
              Every company that tried AI automation ran into the same wall: not capability, accountability.
            </blockquote>
            <p className="mt-4 text-sm leading-6 text-[#CFC3AB]">
              The models do the work. ReceiptOps makes the work legible enough for managers, compliance, finance, and support teams to trust.
            </p>
            <div className="mt-5 rounded-lg border border-[#3C382F] bg-[#1B1915] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#E8C47A]">Pricing logic</p>
              <p className="mt-2 text-sm text-[#CFC3AB]">
                Charge by receipts generated or tasks processed. The buyer already pays for human time, error correction, and automation tools; this is the accountability layer on top.
              </p>
            </div>
          </aside>
        </div>

        <section className="mt-6 grid gap-4 md:grid-cols-4">
          {businessOutcomes.map(([value, label]) => (
            <div key={label} className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
              <p className="font-display text-4xl font-semibold text-ink">{value}</p>
              <p className="mt-2 text-sm text-muted">{label}</p>
            </div>
          ))}
        </section>

        <section className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,1fr)_420px]">
          <div className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Who cares</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Different humans get different value.</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {valueProps.map(([buyer, body]) => (
                <article key={buyer} className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
                  <h3 className="font-display text-xl font-semibold text-ink">{buyer}</h3>
                  <p className="mt-1 text-sm text-muted">{body}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="receipt-paper perforated rounded-lg border border-borderWarm p-5 shadow-receipt">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Demo close</p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink">Proof receipts for AI work.</h2>
            <div className="mt-4 space-y-3 text-sm text-muted">
              <p>Task in: the agent reads operational context.</p>
              <p>Decision out: safe actions execute, risky actions pause.</p>
              <p>Receipt filed: the manager can explain, share, and reverse the decision.</p>
            </div>
            <div className="mt-5 flex h-3 overflow-hidden rounded-full border border-borderWarm bg-white">
              <span className="basis-[40%] bg-[var(--green)]" title="Executed" />
              <span className="basis-[20%] bg-[var(--blue)]" title="Drafted" />
              <span className="basis-[20%] bg-amber" title="Review" />
              <span className="basis-[20%] bg-[var(--red)]" title="Escalated" />
            </div>
          </div>
        </section>

        <section className="mt-6 rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
          <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Expansion path</p>
              <h2 className="font-display text-3xl font-semibold text-ink">How the MVP becomes a company.</h2>
            </div>
            <span className="rounded-md bg-[var(--amber-bg)] px-2 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-amberDark">
              Beyond hackathon
            </span>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {expansionPaths.map(([title, body]) => (
              <div key={title} className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
                <h3 className="font-display text-xl font-semibold text-ink">{title}</h3>
                <p className="mt-1 text-sm text-muted">{body}</p>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
