"use client";

import { useState } from "react";
import type { DatabaseState, Receipt } from "../lib/types";

const tabs: { key: keyof DatabaseState; label: string }[] = [
  { key: "orders", label: "Orders" },
  { key: "stores", label: "Stores" },
  { key: "products", label: "Products" },
  { key: "vendors", label: "Vendors" },
  { key: "cases", label: "Cases" }
];

export function BusinessDatabase({
  database,
  receipts,
  onOpenReceipt
}: {
  database: DatabaseState;
  receipts: Receipt[];
  onOpenReceipt: (receipt: Receipt) => void;
}) {
  const [active, setActive] = useState<keyof DatabaseState>("orders");
  const changedRows = tabs.flatMap((tab) =>
    database[tab.key]
      .filter((row) => row.updated || row.rolledBack)
      .map((row) => ({
        tab: tab.label,
        row
      }))
  );

  return (
    <section className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold">Simulated Business Database</h2>
          <p className="text-sm text-muted">Rows update only through documented agent actions.</p>
        </div>
        <div className="flex rounded-lg border border-borderWarm bg-[#FBFAF6] p-1">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              className={`rounded-md px-3 py-1.5 text-sm font-bold transition ${active === tab.key ? "bg-white text-ink shadow-sm" : "text-muted hover:text-ink"}`}
              onClick={() => setActive(tab.key)}
              type="button"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {changedRows.length > 0 ? (
        <div className="mb-4 grid gap-2 md:grid-cols-2">
          {changedRows.map(({ tab, row }) => {
            const receipt = receipts.find((item) => row.changedBy === item.taskId || String(row.changedBy).includes(item.taskId));
            return (
              <button
                key={`${tab}-${String(row.id)}`}
                className="rounded-lg border border-amber bg-[var(--amber-bg)] p-3 text-left transition hover:bg-[#FFF1D6]"
                onClick={() => {
                  setActive(tabs.find((item) => item.label === tab)?.key ?? active);
                  if (receipt) onOpenReceipt(receipt);
                }}
                type="button"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-white px-2 py-1 text-xs font-bold text-amberDark">{row.rolledBack ? "Rolled back" : "Updated"}</span>
                  <span className="font-mono text-xs font-bold text-muted">{tab}</span>
                </div>
                <div className="mt-2 text-sm font-bold text-ink">{String(row.record)} · {String(row.field)}</div>
                <div className="font-mono text-xs text-muted">{String(row.before)} -&gt; {String(row.value)}</div>
              </button>
            );
          })}
        </div>
      ) : null}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-separate border-spacing-0 text-left text-sm">
          <thead>
            <tr className="text-xs uppercase tracking-[0.12em] text-muted">
              <th className="border-b border-borderWarm px-3 py-2">Record</th>
              <th className="border-b border-borderWarm px-3 py-2">Field</th>
              <th className="border-b border-borderWarm px-3 py-2">Before</th>
              <th className="border-b border-borderWarm px-3 py-2">Current</th>
              <th className="border-b border-borderWarm px-3 py-2">Changed by</th>
            </tr>
          </thead>
          <tbody>
            {database[active].map((row) => {
              const receipt = receipts.find((item) => item.taskId === row.changedBy || String(row.changedBy).includes(item.taskId));
              return (
                <tr key={String(row.id)} className={`${row.updated ? "row-flash border-l-2 border-l-amber" : ""} ${row.rolledBack ? "row-rollback" : ""}`}>
                  <td className="border-b border-borderWarm px-3 py-3 font-bold text-ink">{String(row.record)}</td>
                  <td className="border-b border-borderWarm px-3 py-3 text-muted">{String(row.field)}</td>
                  <td className="border-b border-borderWarm px-3 py-3 font-mono text-muted">{String(row.before)}</td>
                  <td className="border-b border-borderWarm px-3 py-3 font-mono text-ink">{String(row.value)}</td>
                  <td className="border-b border-borderWarm px-3 py-3">
                    {receipt ? (
                      <button className="rounded-md bg-[var(--amber-bg)] px-2 py-1 text-xs font-bold text-amberDark" onClick={() => onOpenReceipt(receipt)} type="button">
                        {String(row.changedBy)}
                      </button>
                    ) : (
                      <span className="text-muted">{String(row.changedBy)}</span>
                    )}
                    {row.updated ? <span className="ml-2 rounded-md bg-[var(--green-bg)] px-2 py-1 text-xs font-bold text-[var(--green)]">Updated</span> : null}
                    {row.rolledBack ? <span className="ml-2 rounded-md bg-[var(--purple-bg)] px-2 py-1 text-xs font-bold text-[var(--purple)]">Rolled back</span> : null}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
