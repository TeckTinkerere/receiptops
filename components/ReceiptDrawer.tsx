"use client";

import { useMemo, useState } from "react";
import type { Correction, Receipt } from "../lib/types";
import { decisionTone } from "../lib/utils";

const corrections: Correction[] = ["Correct", "Wrong", "Too Risky", "Too Cautious"];

function RiskRow({ label, value }: { label: string; value: number }) {
  const color = value >= 75 ? "bg-[var(--red)]" : value >= 40 ? "bg-amber" : "bg-[var(--green)]";
  return (
    <div className="flex items-center justify-between border-b border-dashed border-[#E1D8C8] py-2">
      <span className="text-sm text-muted">{label}</span>
      <span className="flex items-center gap-2 font-mono text-sm font-semibold text-ink">
        <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
        {value}
      </span>
    </div>
  );
}

function Tape({ receipt }: { receipt: Receipt }) {
  return (
    <div className="rounded-lg border border-[#DED2BC] bg-[#111110] p-4 font-mono text-sm text-[#FFFBEA]">
      <div className="flex justify-between border-b border-dashed border-[#6F6C60] pb-2">
        <span>{String(receipt.beforeState.record)}</span>
        <span>{String(receipt.beforeState.field)}</span>
      </div>
      <div className="mt-3 grid gap-2">
        <div className="flex justify-between">
          <span>BEFORE</span>
          <span>{String(receipt.beforeState.value)}</span>
        </div>
        <div className="flex justify-between text-[#F7C66F]">
          <span>AFTER</span>
          <span>{String(receipt.afterState.value)}</span>
        </div>
      </div>
    </div>
  );
}

function receiptHash(receipt: Receipt) {
  const input = `${receipt.id}:${receipt.taskId}:${receipt.decision}:${receipt.timestamp}:${receipt.policyApplied}`;
  let hash = 0;
  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 33 + input.charCodeAt(index)) >>> 0;
  }
  const value = hash.toString(16).toUpperCase().padStart(8, "0");
  return `${value.slice(0, 4)}-${value.slice(4, 8)}`;
}

export function ReceiptDrawer({
  receipt,
  onClose,
  onRollback,
  onCorrection,
  onManagerOverride,
  onReplay
}: {
  receipt: Receipt | null;
  onClose: () => void;
  onRollback: (receipt: Receipt) => void;
  onCorrection: (receipt: Receipt, correction: Correction) => void;
  onManagerOverride: (receipt: Receipt) => void;
  onReplay: (receipt: Receipt) => void;
}) {
  const [simulatedAction, setSimulatedAction] = useState<string | null>(null);
  const hash = useMemo(() => (receipt ? receiptHash(receipt) : ""), [receipt]);

  if (!receipt) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/20" role="dialog" aria-modal="true">
      <button className="absolute inset-0 cursor-default" onClick={onClose} type="button" aria-label="Close receipt drawer" />
      <aside className="receipt-paper perforated absolute right-0 top-0 h-full w-full max-w-2xl overflow-y-auto border-l border-borderWarm p-5 shadow-soft md:p-7">
        <div className="relative">
          <button className="absolute right-0 top-0 rounded-lg border border-borderWarm bg-white px-3 py-1.5 text-sm font-bold text-muted" onClick={onClose} type="button">
            Close
          </button>
          <div className="pr-20">
            <div className="font-mono text-sm font-bold text-muted">{receipt.id} · {receipt.timestamp}</div>
            <h2 className="mt-2 font-display text-3xl font-semibold leading-tight text-ink">{receipt.taskTitle}</h2>
          </div>
          <span className={`stamp mt-5 inline-block rounded-md border-2 px-3 py-2 font-mono text-sm font-bold ${decisionTone(receipt.decision)}`}>
            {receipt.rolledBack ? "ROLLED BACK" : receipt.decision.replace("_", " ")}
          </span>
        </div>

        <section className="mt-6 border-l-4 border-amber bg-white/70 p-4">
          <h3 className="font-bold text-ink">What Happened</h3>
          <p className="mt-2 text-sm text-muted">{receipt.humanSummary}</p>
        </section>

        <section className="mt-5 rounded-lg border border-borderWarm bg-white/70 p-4">
          <h3 className="font-bold text-ink">Risk Dimensions</h3>
          <RiskRow label="Business impact" value={receipt.riskScores.businessImpact} />
          <RiskRow label="Customer sensitivity" value={receipt.riskScores.customerSensitivity} />
          <RiskRow label="Financial risk" value={receipt.riskScores.financialRisk} />
          <RiskRow label="Confidence" value={receipt.riskScores.confidence} />
        </section>

        <section className="mt-5 rounded-lg border border-borderWarm bg-white/70 p-4">
          <h3 className="font-bold text-ink">Evidence</h3>
          <ul className="mt-3 space-y-2 text-sm text-muted">
            {receipt.evidenceUsed.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-5 rounded-lg border border-borderWarm bg-white/70 p-4">
          <h3 className="font-bold text-ink">Policy Applied</h3>
          <blockquote className="mt-3 border-l-2 border-amber pl-3 text-sm text-muted">{receipt.policyApplied}</blockquote>
        </section>

        <section className="mt-5">
          <h3 className="mb-3 font-bold text-ink">Before / After State</h3>
          <Tape receipt={receipt} />
        </section>

        <section className="mt-5 rounded-lg border border-borderWarm bg-white/70 p-4">
          <h3 className="font-bold text-ink">Action Taken</h3>
          <p className="mt-2 text-sm text-muted">{receipt.actionTaken} <span className="rounded-md bg-[#F4F0E8] px-2 py-0.5 text-xs font-bold">(simulated)</span></p>
        </section>

        <section className="mt-5 rounded-lg border border-borderWarm bg-white/70 p-4">
          <h3 className="font-bold text-ink">Receipt Integrity</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Receipt hash</div>
              <div className="font-mono text-sm font-bold text-ink">{hash}</div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Policy version</div>
              <div className="font-mono text-sm font-bold text-ink">SOP-v3.0</div>
            </div>
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Audit packet</div>
              <div className="font-mono text-sm font-bold text-ink">Ready</div>
            </div>
          </div>
        </section>

        {receipt.whyNotActed ? (
          <section className="mt-5 rounded-lg border border-[#F4C7C7] bg-[var(--red-bg)] p-4">
            <h3 className="font-bold text-[var(--red)]">Why I Did Not Act</h3>
            <p className="mt-2 text-sm text-[#6F1D1D]">{receipt.whyNotActed}</p>
          </section>
        ) : null}

        {receipt.draftResponse ? (
          <section className="mt-5 rounded-lg border border-borderWarm bg-white/70 p-4">
            <h3 className="font-bold text-ink">Draft Response</h3>
            <p className="mt-3 rounded-lg bg-[#F8F5ED] p-4 text-sm text-muted">{receipt.draftResponse}</p>
          </section>
        ) : null}

        <section className="mt-5 rounded-lg border border-borderWarm bg-white/70 p-4">
          <h3 className="font-bold text-ink">Human Correction</h3>
          <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {corrections.map((correction) => (
              <button
                key={correction}
                className={`rounded-lg border px-3 py-2 text-sm font-bold transition ${
                  receipt.correctionFeedback === correction ? "border-amber bg-[var(--amber-bg)] text-amberDark" : "border-borderWarm bg-white text-muted hover:text-ink"
                }`}
                onClick={() => onCorrection(receipt, correction)}
                type="button"
              >
                {correction}
              </button>
            ))}
          </div>
        </section>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            className="rounded-lg border border-borderWarm bg-white px-4 py-2 text-sm font-bold text-muted hover:text-ink"
            onClick={() => {
              onReplay(receipt);
              setSimulatedAction("Decision replay started in the activity timeline.");
            }}
            type="button"
          >
            Replay Decision
          </button>
          <button
            className="rounded-lg border border-borderWarm bg-white px-4 py-2 text-sm font-bold text-muted hover:text-ink"
            onClick={() => setSimulatedAction("Share link copied (simulated).")}
            type="button"
          >
            Copy Share Link
          </button>
          <button
            className="rounded-lg border border-borderWarm bg-white px-4 py-2 text-sm font-bold text-muted hover:text-ink"
            onClick={() => setSimulatedAction("Single-receipt audit packet exported (simulated).")}
            type="button"
          >
            Export Receipt
          </button>
          {receipt.rollbackAvailable || receipt.rolledBack ? (
            <button
              className="rounded-lg bg-[var(--red)] px-4 py-2 text-sm font-bold text-white disabled:bg-[#C9C1B5]"
              disabled={receipt.rolledBack}
              onClick={() => onRollback(receipt)}
              type="button"
            >
              {receipt.rolledBack ? "Rolled Back" : "Rollback"}
            </button>
          ) : null}
          {receipt.requiresManagerOverride ? (
            <button
              className="rounded-lg border border-amber bg-[var(--amber-bg)] px-4 py-2 text-sm font-bold text-amberDark"
              onClick={() => onManagerOverride(receipt)}
              type="button"
            >
              {receipt.managerOverrideApproved ? "Override Approved" : "Manager Override"}
            </button>
          ) : null}
        </div>
        {simulatedAction ? <p className="mt-3 text-sm font-bold text-amberDark">{simulatedAction}</p> : null}
      </aside>
    </div>
  );
}
