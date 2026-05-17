import type { Correction, DatabaseState, Decision, Metrics, Receipt, RiskLevel, RiskScores, Status } from "./types";

export const timelineSteps = [
  "Reading task context",
  "Classifying category and urgency",
  "Locating business record",
  "Checking SOP policy",
  "Scoring risk dimensions",
  "Deciding: execute / draft / review / escalate",
  "Applying action to mock database",
  "Generating proof receipt"
];

export function generateReceiptId(index: number) {
  return `RCP-2024-${String(index).padStart(4, "0")}`;
}

export function formatTimestamp(date = new Date()) {
  return new Intl.DateTimeFormat("en-SG", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Singapore"
  }).format(date);
}

export function cloneDatabase(database: DatabaseState): DatabaseState {
  return {
    orders: database.orders.map((row) => ({ ...row })),
    stores: database.stores.map((row) => ({ ...row })),
    products: database.products.map((row) => ({ ...row })),
    vendors: database.vendors.map((row) => ({ ...row })),
    cases: database.cases.map((row) => ({ ...row }))
  };
}

export function decisionToStatus(decision: Decision): Status {
  if (decision === "EXECUTE") return "Executed";
  if (decision === "DRAFT_ONLY") return "Drafted";
  if (decision === "HUMAN_REVIEW") return "Needs Review";
  if (decision === "ESCALATE") return "Escalated";
  return "Pending Approval";
}

export function riskLevelFromScores(scores: RiskScores): RiskLevel {
  const maxRisk = Math.max(scores.businessImpact, scores.customerSensitivity, scores.financialRisk);
  if (maxRisk >= 75) return "High";
  if (maxRisk >= 40) return "Medium";
  return "Low";
}

export function receiptCollection(taskId: string): keyof DatabaseState {
  const map: Record<string, keyof DatabaseState> = {
    "TASK-001": "orders",
    "TASK-002": "stores",
    "TASK-003": "products",
    "TASK-004": "vendors",
    "TASK-005": "cases"
  };
  return map[taskId];
}

export function applyReceiptState(database: DatabaseState, receipt: Receipt, side: "before" | "after"): DatabaseState {
  const next = cloneDatabase(database);
  const collection = receiptCollection(receipt.taskId);
  const targetRecord = String(receipt.afterState.record ?? receipt.beforeState.record);
  next[collection] = next[collection].map((row) => {
    if (String(row.record) !== targetRecord) return row;
    const state = side === "after" ? receipt.afterState : receipt.beforeState;
    return {
      ...row,
      value: state.value,
      changedBy: side === "after" ? receipt.taskId : `Rollback ${receipt.taskId}`,
      updated: side === "after",
      rolledBack: side === "before"
    };
  });
  return next;
}

export function emptyMetrics(): Metrics {
  return {
    tasksProcessed: 0,
    timeSavedMinutes: 0,
    actionsExecuted: 0,
    humanReviewsRequired: 0,
    breakdown: {
      executed: 0,
      drafted: 0,
      reviewed: 0,
      escalated: 0,
      rolledBack: 0
    }
  };
}

export function buildCorrectionSuggestion(feedback: Correction, receipt: Receipt) {
  const base = `${receipt.category} rule suggestion from ${receipt.taskId}:`;
  if (feedback === "Correct") return `${base} keep this decision path and reuse the same evidence checklist next time.`;
  if (feedback === "Wrong") return `${base} require a human check when the same evidence conflicts with the expected business record.`;
  if (feedback === "Too Risky") return `${base} lower the auto-execute threshold when financial or reputation exposure is present.`;
  return `${base} allow direct action when the same verified source and policy evidence are present.`;
}

export function statusTone(status: Status) {
  if (status === "Executed") return "bg-[var(--green-bg)] text-[var(--green)]";
  if (status === "Drafted" || status === "Pending Approval") return "bg-[var(--blue-bg)] text-[var(--blue)]";
  if (status === "Needs Review") return "bg-[var(--amber-bg)] text-[#92400E]";
  if (status === "Escalated") return "bg-[var(--red-bg)] text-[var(--red)]";
  if (status === "Rolled Back") return "bg-[var(--purple-bg)] text-[var(--purple)]";
  if (status === "Processing") return "bg-[#FFF1D6] text-[var(--amber-dark)]";
  return "bg-[#F4F0E8] text-[var(--text-muted)]";
}

export function decisionTone(decision: Decision) {
  if (decision === "EXECUTE") return "border-[var(--green)] text-[var(--green)]";
  if (decision === "DRAFT_ONLY" || decision === "PENDING_APPROVAL") return "border-[var(--blue)] text-[var(--blue)]";
  if (decision === "HUMAN_REVIEW") return "border-[#92400E] text-[#92400E]";
  return "border-[var(--red)] text-[var(--red)]";
}
