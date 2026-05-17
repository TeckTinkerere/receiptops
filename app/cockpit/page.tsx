"use client";

import { useMemo, useState } from "react";
import { AgentTimeline } from "../../components/AgentTimeline";
import { BusinessDatabase } from "../../components/BusinessDatabase";
import { BusinessImpact } from "../../components/BusinessImpact";
import { Hero } from "../../components/Hero";
import { HumanCorrections } from "../../components/HumanCorrections";
import { HumanReviewQueue } from "../../components/HumanReviewQueue";
import { Nav } from "../../components/Nav";
import { OperationsInbox } from "../../components/OperationsInbox";
import { ProofReceiptsGrid } from "../../components/ProofReceiptsGrid";
import { ReceiptDrawer } from "../../components/ReceiptDrawer";
import { SOPPanel } from "../../components/SOPPanel";
import { TrustStack } from "../../components/TrustStack";
import { previewSopEffect, statusForReceipt } from "../../lib/agent";
import { initialDatabaseState, seedTasks, sopRules, type SOPRule } from "../../lib/seedData";
import type { ActivityEvent, AgentOutput, ApprovalMode, Correction, HumanReviewItem, Receipt, RuleCorrection, Task } from "../../lib/types";
import { applyReceiptState, buildCorrectionSuggestion, cloneDatabase, emptyMetrics, formatTimestamp, timelineSteps } from "../../lib/utils";

function sleep(ms: number) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

function resetTasks(): Task[] {
  return seedTasks.map((task) => ({ ...task, status: "Pending", selected: false }));
}

function plannedEvents(): ActivityEvent[] {
  return seedTasks.flatMap((task) =>
    timelineSteps.map((label, index) => ({
      id: `${task.id}-${index}`,
      taskId: task.id,
      label,
      status: "waiting" as const,
      timestamp: ""
    }))
  );
}

export default function CockpitPage() {
  const [approvalMode, setApprovalMode] = useState<ApprovalMode>("Autopilot");
  const [tasks, setTasks] = useState<Task[]>(() => resetTasks());
  const [database, setDatabase] = useState(() => cloneDatabase(initialDatabaseState));
  const [receipts, setReceipts] = useState<Receipt[]>([]);
  const [reviewItems, setReviewItems] = useState<HumanReviewItem[]>([]);
  const [metrics, setMetrics] = useState(() => emptyMetrics());
  const [events, setEvents] = useState<ActivityEvent[]>([]);
  const [isRunning, setIsRunning] = useState(false);
  const [activeReceiptId, setActiveReceiptId] = useState<string | null>(null);
  const [rules, setRules] = useState<SOPRule[]>(() => sopRules.map((rule) => ({ ...rule })));
  const [previewRows, setPreviewRows] = useState<ReturnType<typeof previewSopEffect> | null>(null);
  const [corrections, setCorrections] = useState<RuleCorrection[]>([]);
  const [hasRun, setHasRun] = useState(false);
  const [runError, setRunError] = useState<string | null>(null);

  const activeReceipt = useMemo(() => receipts.find((receipt) => receipt.id === activeReceiptId) ?? null, [activeReceiptId, receipts]);

  function resetDemo() {
    setTasks(resetTasks());
    setDatabase(cloneDatabase(initialDatabaseState));
    setReceipts([]);
    setReviewItems([]);
    setMetrics(emptyMetrics());
    setEvents([]);
    setIsRunning(false);
    setActiveReceiptId(null);
    setPreviewRows(null);
    setCorrections([]);
    setHasRun(false);
    setRunError(null);
  }

  async function runAgent() {
    setIsRunning(true);
    setHasRun(false);
    setRunError(null);
    setReceipts([]);
    setReviewItems([]);
    setMetrics(emptyMetrics());
    setEvents(plannedEvents());
    setTasks(resetTasks());
    setDatabase(cloneDatabase(initialDatabaseState));

    try {
      const response = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approvalMode, rules, database: initialDatabaseState })
      });

      if (!response.ok) {
        throw new Error(`Agent route returned ${response.status}`);
      }

      const output = (await response.json()) as AgentOutput;
      let progressiveDatabase = cloneDatabase(initialDatabaseState);

      for (const task of seedTasks) {
        setTasks((current) => current.map((item) => (item.id === task.id ? { ...item, status: "Processing" } : item)));

        for (let stepIndex = 0; stepIndex < timelineSteps.length; stepIndex += 1) {
          const id = `${task.id}-${stepIndex}`;
          setEvents((current) =>
            current.map((event) => (event.id === id ? { ...event, status: "running", timestamp: formatTimestamp() } : event))
          );
          await sleep(70);
          setEvents((current) => current.map((event) => (event.id === id ? { ...event, status: "done" } : event)));
        }

        const receipt = output.receipts.find((item) => item.taskId === task.id);
        if (receipt) {
          setReceipts((current) => [...current, receipt]);
          if (receipt.decision === "EXECUTE" && approvalMode === "Autopilot") {
            progressiveDatabase = applyReceiptState(progressiveDatabase, receipt, "after");
            setDatabase(progressiveDatabase);
          }
          setTasks((current) => current.map((item) => (item.id === task.id ? { ...item, status: statusForReceipt(receipt) } : item)));
        }
        await sleep(120);
      }

      setDatabase(output.updatedDatabase);
      setReviewItems(output.humanReviewItems);
      setMetrics(output.metrics);
      setHasRun(true);
    } catch (error) {
      console.warn("[ReceiptOps] Demo agent run recovered:", error);
      setRunError("Agent run could not complete. Reset the demo and try again.");
      setEvents((current) => current.map((event) => (event.status === "running" ? { ...event, status: "error" } : event)));
      setTasks((current) => current.map((task) => (task.status === "Processing" ? { ...task, status: "Pending" } : task)));
    } finally {
      setIsRunning(false);
    }
  }

  function openReceipt(receipt: Receipt) {
    setActiveReceiptId(receipt.id);
  }

  function rollbackReceipt(receipt: Receipt) {
    setDatabase((current) => applyReceiptState(current, receipt, "before"));
    setReceipts((current) => current.map((item) => (item.id === receipt.id ? { ...item, rolledBack: true, rollbackAvailable: false } : item)));
    setTasks((current) => current.map((task) => (task.id === receipt.taskId ? { ...task, status: "Rolled Back" } : task)));
    setMetrics((current) => ({
      ...current,
      breakdown: {
        ...current.breakdown,
        rolledBack: current.breakdown.rolledBack + 1
      }
    }));
  }

  function recordCorrection(receipt: Receipt, correction: Correction) {
    const suggested = buildCorrectionSuggestion(correction, receipt);
    const entry: RuleCorrection = {
      taskId: receipt.taskId,
      feedback: correction,
      suggested,
      timestamp: new Date().toISOString()
    };
    setCorrections((current) => [entry, ...current]);
    setReceipts((current) =>
      current.map((item) =>
        item.id === receipt.id ? { ...item, correctionFeedback: correction, suggestedRuleUpdate: suggested } : item
      )
    );
  }

  function saveCorrectionAsRule(correction: RuleCorrection) {
    setRules((current) => [
      ...current,
      {
        id: `suggested-${correction.taskId}-${current.length}`,
        title: `Suggested Rule ${correction.taskId}`,
        text: correction.suggested
      }
    ]);
  }

  function approveReview(item: HumanReviewItem) {
    const receipt = receipts.find((candidate) => candidate.taskId === item.taskId);
    setReviewItems((current) => current.map((review) => (review.id === item.id ? { ...review, status: "Approved" } : review)));
    if (!receipt) return;
    setDatabase((current) => applyReceiptState(current, receipt, "after"));
    setReceipts((current) =>
      current.map((candidate) =>
        candidate.id === receipt.id
          ? {
              ...candidate,
              decision: candidate.decision === "PENDING_APPROVAL" ? "EXECUTE" : candidate.decision,
              rollbackAvailable: true,
              humanReviewRequired: false
            }
          : candidate
      )
    );
    setTasks((current) =>
      current.map((task) => (task.id === item.taskId ? { ...task, status: receipt.decision === "PENDING_APPROVAL" ? "Executed" : task.status } : task))
    );
  }

  function dismissReview(item: HumanReviewItem) {
    setReviewItems((current) => current.map((review) => (review.id === item.id ? { ...review, status: "Dismissed" } : review)));
  }

  function managerOverride(receipt: Receipt) {
    setReceipts((current) => current.map((item) => (item.id === receipt.id ? { ...item, managerOverrideApproved: true } : item)));
  }

  async function replayDecision(receipt: Receipt) {
    setIsRunning(true);
    const replayEvents = timelineSteps.map((label, index) => ({
      id: `${receipt.taskId}-replay-${index}-${Date.now()}`,
      taskId: receipt.taskId,
      label,
      status: "waiting" as const,
      timestamp: ""
    }));
    setEvents(replayEvents);

    for (let stepIndex = 0; stepIndex < replayEvents.length; stepIndex += 1) {
      const id = replayEvents[stepIndex].id;
      setEvents((current) => current.map((event) => (event.id === id ? { ...event, status: "running", timestamp: formatTimestamp() } : event)));
      await sleep(85);
      setEvents((current) => current.map((event) => (event.id === id ? { ...event, status: "done" } : event)));
    }

    setIsRunning(false);
  }

  return (
    <main id="top" className="min-h-screen">
      <Nav approvalMode={approvalMode} isRunning={isRunning} onModeChange={setApprovalMode} onRun={runAgent} onReset={resetDemo} />
      <Hero
        metrics={metrics}
        approvalMode={approvalMode}
        isRunning={isRunning}
        receiptCount={receipts.length}
        reviewCount={reviewItems.length}
        onRun={runAgent}
        onReset={resetDemo}
      />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 pb-10 md:px-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="space-y-5">
          {runError ? (
            <div className="rounded-lg border border-[#F4C7C7] bg-[var(--red-bg)] px-4 py-3 text-sm font-bold text-[var(--red)]">{runError}</div>
          ) : null}
          <OperationsInbox tasks={tasks} />
          <BusinessDatabase database={database} receipts={receipts} onOpenReceipt={openReceipt} />
          <ProofReceiptsGrid receipts={receipts} onOpenReceipt={openReceipt} />
          <TrustStack receipts={receipts} metrics={metrics} hasRun={hasRun} />
          <HumanReviewQueue items={reviewItems} onApprove={approveReview} onDismiss={dismissReview} />
          <SOPPanel rules={rules} setRules={setRules} previewRows={previewRows} setPreviewRows={setPreviewRows} />
          <HumanCorrections corrections={corrections} onSaveRule={saveCorrectionAsRule} />
          <BusinessImpact metrics={metrics} visible={hasRun} />
        </div>
        <div className="space-y-5 lg:sticky lg:top-24 lg:self-start">
          <AgentTimeline events={events} isRunning={isRunning} />
        </div>
      </div>
      <ReceiptDrawer
        receipt={activeReceipt}
        onClose={() => setActiveReceiptId(null)}
        onRollback={rollbackReceipt}
        onCorrection={recordCorrection}
        onManagerOverride={managerOverride}
        onReplay={replayDecision}
      />
    </main>
  );
}
