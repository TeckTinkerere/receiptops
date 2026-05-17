"use client";

import Link from "next/link";
import type { ApprovalMode } from "../lib/types";

const modes: ApprovalMode[] = ["Autopilot", "Approval-First", "Manual"];

const useCaseLinks = [
  { href: "/", label: "Overview" },
  { href: "/receipts", label: "Proof Receipts" },
  { href: "/review", label: "Human Review" },
  { href: "/policy", label: "SOP Training" },
  { href: "/impact", label: "Business Case" }
];

export function Nav({
  approvalMode,
  isRunning,
  onModeChange,
  onRun,
  onReset
}: {
  approvalMode: ApprovalMode;
  isRunning: boolean;
  onModeChange: (mode: ApprovalMode) => void;
  onRun: () => void;
  onReset: () => void;
}) {
  const runTone =
    approvalMode === "Autopilot"
      ? "bg-[var(--green)] hover:bg-[#14532D]"
      : approvalMode === "Approval-First"
        ? "bg-amber hover:bg-amberDark"
        : "bg-[#5C5B57] hover:bg-[#3F3E3B]";

  return (
    <header className="sticky top-0 z-40 border-b border-borderWarm/90 bg-[rgba(250,250,247,0.88)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
        <Link href="/" className="font-display text-2xl font-bold tracking-normal text-ink">
          Receipt<span className="text-amber">Ops.</span>
        </Link>
        <div className="flex flex-wrap items-center gap-3">
          <details className="group relative">
            <summary className="list-none rounded-lg border border-borderWarm bg-white px-3 py-2 text-sm font-bold text-muted shadow-sm transition hover:border-amber hover:text-ink">
              Use Cases
            </summary>
            <div className="absolute left-0 top-[calc(100%+8px)] z-50 w-56 rounded-lg border border-borderWarm bg-white p-2 shadow-soft">
              {useCaseLinks.map((link) => (
                <Link key={link.href} href={link.href} className="block rounded-md px-3 py-2 text-sm font-bold text-muted transition hover:bg-[var(--amber-bg)] hover:text-ink">
                  {link.label}
                </Link>
              ))}
            </div>
          </details>
          <div className="flex items-center rounded-lg border border-borderWarm bg-white p-1 shadow-sm" aria-label="Approval Mode">
            {modes.map((mode) => (
              <button
                key={mode}
                className={`rounded-md px-3 py-2 text-sm font-semibold transition ${
                  approvalMode === mode ? "bg-[#111110] text-white" : "text-muted hover:bg-[#F4F0E8]"
                }`}
                disabled={isRunning}
                onClick={() => onModeChange(mode)}
                type="button"
              >
                {mode}
              </button>
            ))}
          </div>
          <button
            className={`rounded-lg px-4 py-2 text-sm font-bold text-white shadow-sm transition ${runTone} disabled:opacity-60`}
            disabled={isRunning}
            onClick={onRun}
            type="button"
          >
            {isRunning ? "Agent Running" : "Run Ops Agent"}
          </button>
          <button className="rounded-lg border border-borderWarm px-4 py-2 text-sm font-bold text-muted transition hover:bg-white" onClick={onReset} type="button">
            Reset
          </button>
        </div>
      </div>
    </header>
  );
}
