"use client";

import { previewSopEffect } from "../lib/agent";
import type { SOPRule } from "../lib/seedData";

export function SOPPanel({
  rules,
  setRules,
  previewRows,
  setPreviewRows
}: {
  rules: SOPRule[];
  setRules: (rules: SOPRule[]) => void;
  previewRows: ReturnType<typeof previewSopEffect> | null;
  setPreviewRows: (rows: ReturnType<typeof previewSopEffect>) => void;
}) {
  return (
    <details className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm" open>
      <summary className="cursor-pointer font-display text-2xl font-semibold">Business SOP</summary>
      <p className="mt-2 text-sm text-muted">Edit the policy text, then preview how the agent's decisions would change before running live.</p>
      <div className="mt-4 grid gap-3">
        {rules.map((rule) => (
          <label key={rule.id} className="block">
            <span className="text-sm font-bold text-ink">{rule.title}</span>
            <textarea
              className="mt-1 min-h-24 w-full resize-y rounded-lg border border-borderWarm bg-[#FBFAF6] p-3 text-sm text-ink outline-none transition focus:border-amber"
              value={rule.text}
              onChange={(event) =>
                setRules(rules.map((item) => (item.id === rule.id ? { ...item, text: event.target.value } : item)))
              }
            />
          </label>
        ))}
      </div>
      <button className="mt-4 rounded-lg bg-amber px-4 py-2 text-sm font-bold text-white hover:bg-amberDark" onClick={() => setPreviewRows(previewSopEffect(rules))} type="button">
        Preview Effect
      </button>
      {previewRows ? (
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[560px] border-separate border-spacing-0 text-left text-sm">
            <thead>
              <tr className="text-xs uppercase tracking-[0.12em] text-muted">
                <th className="border-b border-borderWarm px-3 py-2">Task</th>
                <th className="border-b border-borderWarm px-3 py-2">Previous Decision</th>
                <th className="border-b border-borderWarm px-3 py-2">New Decision</th>
              </tr>
            </thead>
            <tbody>
              {previewRows.map((row) => (
                <tr key={row.task}>
                  <td className="border-b border-borderWarm px-3 py-2 font-bold">{row.task}</td>
                  <td className="border-b border-borderWarm px-3 py-2 font-mono">{row.previousDecision}</td>
                  <td className="border-b border-borderWarm px-3 py-2 font-mono text-amberDark">{row.newDecision}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </details>
  );
}
