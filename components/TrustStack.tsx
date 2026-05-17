"use client";

import { useMemo, useState } from "react";
import type { Metrics, Receipt } from "../lib/types";

function receiptHash(receipts: Receipt[]) {
  const input = receipts.map((receipt) => `${receipt.id}:${receipt.taskId}:${receipt.decision}:${receipt.timestamp}`).join("|") || "empty";
  let hash = 0;
  for (let index = 0; index < input.length; index += 1) {
    hash = (hash * 31 + input.charCodeAt(index)) >>> 0;
  }
  return `RO-${hash.toString(16).toUpperCase().padStart(8, "0").slice(0, 4)}-${hash.toString(16).toUpperCase().padStart(8, "0").slice(4, 8)}`;
}

const connectors = ["Shopify", "Zendesk", "Airtable", "Slack", "Gmail"];

export function TrustStack({ receipts, metrics, hasRun }: { receipts: Receipt[]; metrics: Metrics; hasRun: boolean }) {
  const [exported, setExported] = useState(false);
  const packetHash = useMemo(() => receiptHash(receipts), [receipts]);
  const riskyHeld = metrics.breakdown.reviewed + metrics.breakdown.escalated;
  const laborSaved = Math.round(metrics.timeSavedMinutes * 2.85);

  return (
    <section className="rounded-lg border border-borderWarm bg-card p-5 shadow-sm">
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.16em] text-amberDark">Accountability layer</p>
          <h2 className="mt-1 font-display text-2xl font-semibold">Proof That Travels With The Work</h2>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            ReceiptOps turns each AI action into an audit packet: policy version, receipt hashes, before/after records, human feedback, and rollback evidence.
          </p>
        </div>
        <button
          className="rounded-lg bg-amber px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-amberDark disabled:bg-[#C9C1B5]"
          disabled={!hasRun}
          onClick={() => setExported(true)}
          type="button"
        >
          {exported ? "Audit Packet Ready" : "Export Audit Packet"}
        </button>
      </div>

      <div className="mt-5 grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
          <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Tamper evidence</div>
          <div className="mt-2 font-mono text-xl font-semibold text-ink">{packetHash}</div>
          <p className="mt-2 text-sm text-muted">Policy version SOP-v3.0 is stamped onto every receipt.</p>
        </div>
        <div className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
          <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Risk avoided</div>
          <div className="mt-2 font-mono text-xl font-semibold text-ink">{hasRun ? riskyHeld : 0} held actions</div>
          <p className="mt-2 text-sm text-muted">Sensitive work is routed before it becomes a finance, legal, or reputation issue.</p>
        </div>
        <div className="rounded-lg border border-borderWarm bg-[#FBFAF6] p-4">
          <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Estimated value</div>
          <div className="mt-2 font-mono text-xl font-semibold text-ink">${hasRun ? laborSaved : 0}</div>
          <p className="mt-2 text-sm text-muted">Demo estimate from saved operator time, before counting avoided mistakes.</p>
        </div>
      </div>

      <div className="mt-5 rounded-lg border border-dashed border-borderWarm bg-[var(--bg-receipt)] p-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="font-bold text-ink">Fits above the tools ops already use</h3>
            <p className="text-sm text-muted">Connector targets are simulated for the demo; the receipt layer is the product.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            {connectors.map((connector) => (
              <span key={connector} className="rounded-full border border-borderWarm bg-white px-3 py-1 text-xs font-bold text-muted">
                {connector} <span className="font-mono">(simulated)</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
