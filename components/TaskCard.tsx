"use client";

import { useState } from "react";
import { riskByTask } from "../lib/seedData";
import type { Task } from "../lib/types";
import { riskLevelFromScores, statusTone } from "../lib/utils";

const urgencyBorder = {
  Low: "border-l-[#166534]",
  Medium: "border-l-[#C17F24]",
  High: "border-l-[#9C6419]",
  Critical: "border-l-[#991B1B]"
};

export function TaskCard({ task }: { task: Task }) {
  const [open, setOpen] = useState(false);
  const scores = riskByTask[task.id];
  const level = riskLevelFromScores(scores);
  const dots = ["Low", "Medium", "High"] as const;

  return (
    <article className={`rounded-lg border border-borderWarm border-l-2 bg-white p-4 shadow-sm transition hover:shadow-soft ${urgencyBorder[task.urgency]}`}>
      <button className="flex w-full items-start gap-4 text-left" onClick={() => setOpen((value) => !value)} type="button">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-bold text-ink">{task.title}</h3>
            <span className={`rounded-md px-2 py-1 text-xs font-bold ${statusTone(task.status)}`}>{task.status}</span>
          </div>
          <p className="mt-1 truncate text-sm text-muted">{task.description}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#F4F0E8] px-2.5 py-1 text-xs font-bold text-muted">{task.category}</span>
            <span className="rounded-full bg-[#F4F0E8] px-2.5 py-1 text-xs font-bold text-muted">{task.source}</span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <div className="flex gap-1" aria-label={`${level} risk`}>
            {dots.map((dot) => (
              <span
                key={dot}
                className={`h-2 w-6 rounded-full ${
                  dots.indexOf(dot) <= dots.indexOf(level)
                    ? dot === "Low"
                      ? "bg-[var(--green)]"
                      : dot === "Medium"
                        ? "bg-amber"
                        : "bg-[var(--red)]"
                    : "bg-[#E8E4DC]"
                }`}
              />
            ))}
          </div>
          <span className="font-mono text-lg text-muted">{open ? "⌃" : "⌄"}</span>
        </div>
      </button>
      {open ? (
        <div className="mt-4 border-t border-dashed border-borderWarm pt-4 text-sm text-muted">
          <p>{task.description}</p>
          <dl className="mt-3 grid gap-2 sm:grid-cols-3">
            <div>
              <dt className="font-bold text-ink">Urgency</dt>
              <dd>{task.urgency}</dd>
            </div>
            <div>
              <dt className="font-bold text-ink">Created</dt>
              <dd>{new Date(task.createdAt).toLocaleTimeString("en-SG", { hour: "2-digit", minute: "2-digit" })}</dd>
            </div>
            <div>
              <dt className="font-bold text-ink">Risk</dt>
              <dd>{level}</dd>
            </div>
          </dl>
        </div>
      ) : null}
    </article>
  );
}
