import type { Receipt } from "../lib/types";
import { ReceiptCard } from "./ReceiptCard";

export function ProofReceiptsGrid({ receipts, onOpenReceipt }: { receipts: Receipt[]; onOpenReceipt: (receipt: Receipt) => void }) {
  return (
    <section className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm">
      <div className="mb-4">
        <h2 className="font-display text-2xl font-semibold">Proof Receipts</h2>
        <p className="text-sm text-muted">Structured evidence for every action and non-action.</p>
      </div>
      {receipts.length === 0 ? (
        <div className="rounded-lg border border-dashed border-borderWarm p-6 text-sm text-muted">Receipts print here as the agent finishes each task.</div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          {receipts.map((receipt) => (
            <ReceiptCard key={receipt.id} receipt={receipt} onOpen={onOpenReceipt} />
          ))}
        </div>
      )}
    </section>
  );
}
