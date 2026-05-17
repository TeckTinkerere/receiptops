import type { Receipt } from "../lib/types";
import { decisionTone } from "../lib/utils";

export function ReceiptCard({ receipt, onOpen }: { receipt: Receipt; onOpen: (receipt: Receipt) => void }) {
  return (
    <button
      className="receipt-paper perforated print-in relative w-full rounded-lg border border-borderWarm p-5 text-left shadow-receipt transition hover:-translate-y-0.5 hover:shadow-soft"
      onClick={() => onOpen(receipt)}
      type="button"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="font-mono text-xs font-semibold text-muted">{receipt.id}</div>
          <h3 className="mt-1 font-display text-xl font-semibold text-ink">{receipt.taskTitle}</h3>
        </div>
        <span className={`stamp rounded-md border-2 px-2 py-1 font-mono text-xs font-bold ${decisionTone(receipt.decision)}`}>{receipt.rolledBack ? "ROLLED BACK" : receipt.decision.replace("_", " ")}</span>
      </div>
      <div className="mt-5 border-t border-dashed border-[#D8CCB2] pt-4">
        <div className="flex items-end justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.12em] text-muted">Confidence</div>
            <div className="font-mono text-3xl font-semibold text-ink">{receipt.confidence}</div>
          </div>
          <div className="h-16 w-16 rounded-full border-4 border-[#E6D5B6] p-1">
            <div className="flex h-full w-full items-center justify-center rounded-full border border-amber font-mono text-xs font-bold text-amberDark">{receipt.confidence}%</div>
          </div>
        </div>
        <div className="mt-4 font-mono text-xs text-muted">{receipt.timestamp}</div>
      </div>
    </button>
  );
}
