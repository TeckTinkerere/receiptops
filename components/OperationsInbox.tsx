"use client";

import { useMemo, useState } from "react";
import type { Status, Task } from "../lib/types";
import { TaskCard } from "./TaskCard";

export function OperationsInbox({ tasks }: { tasks: Task[] }) {
  const [category, setCategory] = useState("All categories");
  const [source, setSource] = useState("All sources");
  const [status, setStatus] = useState<Status | "All statuses">("All statuses");

  const categories = useMemo(() => ["All categories", ...Array.from(new Set(tasks.map((task) => task.category)))], [tasks]);
  const sources = useMemo(() => ["All sources", ...Array.from(new Set(tasks.map((task) => task.source)))], [tasks]);
  const visibleTasks = tasks.filter((task) => {
    const categoryMatch = category === "All categories" || task.category === category;
    const sourceMatch = source === "All sources" || task.source === source;
    const statusMatch = status === "All statuses" || task.status === status;
    return categoryMatch && sourceMatch && statusMatch;
  });

  return (
    <section className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm">
      <div className="mb-4 flex flex-col gap-3 xl:flex-row xl:items-end xl:justify-between">
        <div>
          <h2 className="font-display text-2xl font-semibold">Operations Inbox</h2>
          <p className="text-sm text-muted">Five live ops tasks waiting for an accountable decision.</p>
        </div>
        <div className="grid gap-2 sm:grid-cols-3">
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Category</span>
            <select className="mt-1 w-full rounded-lg border border-borderWarm bg-[#FBFAF6] px-3 py-2 text-sm font-bold text-ink outline-none focus:border-amber" value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Source</span>
            <select className="mt-1 w-full rounded-lg border border-borderWarm bg-[#FBFAF6] px-3 py-2 text-sm font-bold text-ink outline-none focus:border-amber" value={source} onChange={(event) => setSource(event.target.value)}>
              {sources.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-muted">Status</span>
            <select className="mt-1 w-full rounded-lg border border-borderWarm bg-[#FBFAF6] px-3 py-2 text-sm font-bold text-ink outline-none focus:border-amber" value={status} onChange={(event) => setStatus(event.target.value as Status | "All statuses")}>
              {["All statuses", "Pending", "Processing", "Executed", "Drafted", "Needs Review", "Escalated", "Rolled Back", "Pending Approval"].map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
      </div>
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-borderWarm bg-[#FBFAF6] px-3 py-2">
        <span className="font-mono text-xs font-semibold text-amberDark">{visibleTasks.length} visible · {tasks.length} total</span>
        <button
          className="rounded-md border border-borderWarm bg-white px-2 py-1 text-xs font-bold text-muted hover:text-ink"
          onClick={() => {
            setCategory("All categories");
            setSource("All sources");
            setStatus("All statuses");
          }}
          type="button"
        >
          Clear filters
        </button>
      </div>
      <div className="space-y-3">
        {visibleTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </section>
  );
}
