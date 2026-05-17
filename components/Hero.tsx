"use client";

import { useMemo, useState } from "react";
import type { ApprovalMode, Metrics } from "../lib/types";
import { MetricsPill } from "./MetricsPill";

export function Hero({
  metrics,
  approvalMode,
  isRunning,
  receiptCount,
  reviewCount,
  onRun,
  onReset
}: {
  metrics: Metrics;
  approvalMode: ApprovalMode;
  isRunning: boolean;
  receiptCount: number;
  reviewCount: number;
  onRun: () => void;
  onReset: () => void;
}) {
  const [runProfile, setRunProfile] = useState("Today's ops queue");
  const [riskGate, setRiskGate] = useState("85% confidence / Medium risk");
  const [receiptOutput, setReceiptOutput] = useState("Receipts + rollback");

  const routeLabel = useMemo(() => {
    if (typeof window === "undefined") return "Mock-ready waterfall";
    return "Mock-ready waterfall";
  }, []);

  const modeTone =
    approvalMode === "Autopilot"
      ? "border-[var(--green)] bg-[var(--green-bg)] text-[var(--green)]"
      : approvalMode === "Approval-First"
        ? "border-amber bg-[var(--amber-bg)] text-amberDark"
        : "border-[#C9C1B5] bg-[#F4F0E8] text-muted";

  return (
    <section className="mx-auto max-w-7xl px-4 pb-5 pt-6 md:px-6 md:pb-6 md:pt-8">
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(420px,0.85fr)]">
        <div className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md border border-amber bg-[var(--amber-bg)] px-2.5 py-1 font-mono text-xs font-bold uppercase tracking-[0.14em] text-amberDark">
              Live agent cockpit
            </span>
            <span className={`rounded-md border px-2.5 py-1 text-xs font-bold ${modeTone}`}>{approvalMode}</span>
            <span className="rounded-md border border-borderWarm bg-[#FBFAF6] px-2.5 py-1 font-mono text-xs font-bold text-muted">{routeLabel}</span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-4xl font-bold leading-[1.04] tracking-normal text-ink md:text-6xl">
            Your AI agent took 47 actions this week.
            <span className="block">Can you explain any of them?</span>
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
            Run repetitive ops work from a controlled agent console. Every decision leaves a proof receipt with evidence, policy, risk, owner handoff, and rollback.
          </p>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Run profile</span>
              <select className="mt-1 w-full rounded-lg border border-borderWarm bg-[#FBFAF6] px-3 py-2 text-sm font-bold text-ink outline-none focus:border-amber" value={runProfile} onChange={(event) => setRunProfile(event.target.value)}>
                <option>Today's ops queue</option>
                <option>Refund + catalog only</option>
                <option>High-risk triage</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Risk gate</span>
              <select className="mt-1 w-full rounded-lg border border-borderWarm bg-[#FBFAF6] px-3 py-2 text-sm font-bold text-ink outline-none focus:border-amber" value={riskGate} onChange={(event) => setRiskGate(event.target.value)}>
                <option>85% confidence / Medium risk</option>
                <option>90% confidence / Low risk</option>
                <option>Manual approval for finance</option>
              </select>
            </label>
            <label className="block">
              <span className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Output</span>
              <select className="mt-1 w-full rounded-lg border border-borderWarm bg-[#FBFAF6] px-3 py-2 text-sm font-bold text-ink outline-none focus:border-amber" value={receiptOutput} onChange={(event) => setReceiptOutput(event.target.value)}>
                <option>Receipts + rollback</option>
                <option>Audit packet only</option>
                <option>Review queue only</option>
              </select>
            </label>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button className="rounded-lg bg-amber px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-amberDark disabled:opacity-60" disabled={isRunning} onClick={onRun} type="button">
              {isRunning ? "Agent Running" : "Run Ops Agent"}
            </button>
            <button className="rounded-lg border border-borderWarm bg-white px-4 py-3 text-sm font-bold text-muted transition hover:text-ink" onClick={onReset} type="button">
              Reset Demo
            </button>
            <span className="font-mono text-xs font-bold text-muted">
              {runProfile} · {riskGate} · {receiptOutput}
            </span>
          </div>
        </div>

        <aside className="rounded-lg border border-[#2E2B25] bg-[#111110] p-5 text-[#FFFBEA] shadow-soft">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#E8C47A]">Agent console</p>
              <h2 className="mt-1 font-display text-2xl font-semibold">ReceiptOps Runner</h2>
            </div>
            <span className={`h-3 w-3 rounded-full ${isRunning ? "animate-pulse bg-amber" : "bg-[var(--green)]"}`} />
          </div>
          <div className="mt-5 grid gap-3">
            <div className="rounded-lg border border-[#3C382F] bg-[#1B1915] p-3">
              <div className="flex items-center justify-between font-mono text-xs text-[#BEB49F]">
                <span>Model route</span>
                <span>Priority 4 active</span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                {["ChatGPT", "OpenAI", "Claude", "Mock"].map((route, index) => (
                  <span key={route} className={`rounded-md px-2 py-1 text-xs font-bold ${index === 3 ? "bg-[var(--green-bg)] text-[var(--green)]" : "bg-[#2B2822] text-[#BEB49F]"}`}>
                    {route}
                  </span>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg border border-[#3C382F] bg-[#1B1915] p-3">
                <div className="font-mono text-2xl font-semibold">{receiptCount}</div>
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#BEB49F]">Receipts</div>
              </div>
              <div className="rounded-lg border border-[#3C382F] bg-[#1B1915] p-3">
                <div className="font-mono text-2xl font-semibold">{reviewCount}</div>
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#BEB49F]">Reviews</div>
              </div>
              <div className="rounded-lg border border-[#3C382F] bg-[#1B1915] p-3">
                <div className="font-mono text-2xl font-semibold">{isRunning ? "ON" : "IDLE"}</div>
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#BEB49F]">Agent</div>
              </div>
            </div>
            <div className="rounded-lg border border-dashed border-[#5C523F] bg-[#171511] p-3">
              <div className="font-mono text-xs font-bold uppercase tracking-[0.12em] text-[#E8C47A]">Next decision</div>
              <p className="mt-2 text-sm text-[#D8CEB8]">
                {isRunning
                  ? "Reading context, checking SOP, scoring risk, and printing receipts."
                  : receiptCount > 0
                    ? "Open a receipt, replay the decision, export an audit packet, or roll back a change."
                    : "Ready to process 5 seeded ops tasks with zero API keys."}
              </p>
            </div>
          </div>
        </aside>
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <MetricsPill label="Tasks Processed" value={metrics.tasksProcessed} />
        <MetricsPill label="Time Saved" value={metrics.timeSavedMinutes} suffix="m" />
        <MetricsPill label="Auto-Executed" value={metrics.actionsExecuted} />
        <MetricsPill label="Sent to Review" value={metrics.humanReviewsRequired} />
      </div>
    </section>
  );
}
