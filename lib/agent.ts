import { receiptCopy } from "./receiptCopy";
import { initialDatabaseState, riskByTask, seedTasks, signalByTask, sopRules, type SOPRule } from "./seedData";
import type { AgentOutput, ApprovalMode, DatabaseState, Decision, HumanReviewItem, Receipt, RiskScores, Task } from "./types";
import {
  applyReceiptState,
  cloneDatabase,
  decisionToStatus,
  formatTimestamp,
  generateReceiptId,
  riskLevelFromScores,
  timelineSteps
} from "./utils";
import { decideWithMockAgent } from "./mockAgent";

const policyByCategory: Record<string, string> = {
  Refund: "Refund Policy",
  "Merchant Ops": "Store Hours Policy",
  "Catalog Ops": "Product Price Policy",
  "Vendor Ops": "Vendor Onboarding",
  "Support Escalation": "Support Escalation"
};

const recordChanges: Record<string, { record: string; field: string; before: string; after: string }> = {
  "TASK-001": { record: "Order #ORD-2048", field: "Refund status", before: "None", after: "Partial draft" },
  "TASK-002": { record: "Store #ST-TMP-01", field: "Sat hours", before: "11AM–6PM", after: "10AM–8PM" },
  "TASK-003": { record: "SKU SNK-881", field: "List price", before: "$3.90", after: "$4.50" },
  "TASK-004": { record: "Vendor #VEN-102", field: "Status", before: "Submitted", after: "Needs follow-up" },
  "TASK-005": { record: "Case #SUP-998", field: "Status", before: "New", after: "Escalated" }
};

const evidenceByTask: Record<string, string[]> = {
  "TASK-001": [
    "Order #ORD-2048 was delivered 72 hours later than expected.",
    "Refund request came through the customer support inbox.",
    "Refund SOP allows partial refund after the 48-hour threshold."
  ],
  "TASK-002": [
    "Request originated from the verified merchant portal.",
    "Merchant named the Tampines outlet and Saturday schedule.",
    "No conflicting store-hours update is pending."
  ],
  "TASK-003": [
    "Internal QA flagged SKU SNK-881.",
    "Task explicitly references a supplier update.",
    "Price delta is $0.60 and before/after values are preserved."
  ],
  "TASK-004": [
    "Onboarding form is missing bank account details.",
    "Onboarding form is missing UEN.",
    "Vendor policy requires both fields before approval."
  ],
  "TASK-005": [
    "Customer reports a double charge.",
    "Customer threatens to post publicly today.",
    "Payment disputes and public complaint threats both require escalation."
  ]
};

const actionByDecision: Record<Decision, string> = {
  EXECUTE: "Applied the approved change to the simulated business database and generated a reversible receipt.",
  DRAFT_ONLY: "Prepared the operator-facing draft and recorded the before/after state without sending a live message.",
  HUMAN_REVIEW: "Held execution, prepared a follow-up path, and routed the task to human review.",
  ESCALATE: "Escalated the task to a human operator and drafted a holding response without taking payment action.",
  PENDING_APPROVAL: "Prepared the action and receipt, then held execution until an operator approves it."
};

function policyForTask(task: Task, rules: SOPRule[]) {
  const title = policyByCategory[task.category];
  return rules.find((rule) => rule.title === title)?.text ?? sopRules.find((rule) => rule.title === title)?.text ?? "";
}

function copyForTask(taskId: string) {
  return receiptCopy[taskId as keyof typeof receiptCopy];
}

function enforceApprovalMode(mode: ApprovalMode, baseDecision: Decision, scores: RiskScores): Decision {
  if (mode === "Manual") {
    return baseDecision === "EXECUTE" ? "DRAFT_ONLY" : baseDecision;
  }

  if (mode === "Approval-First" && baseDecision === "EXECUTE") {
    return "PENDING_APPROVAL";
  }

  if (mode === "Autopilot" && baseDecision === "EXECUTE") {
    const riskLevel = riskLevelFromScores(scores);
    return scores.confidence >= 85 && riskLevel !== "High" ? "EXECUTE" : "HUMAN_REVIEW";
  }

  return baseDecision;
}

function shouldApplyDatabaseChange(mode: ApprovalMode, decision: Decision) {
  if (mode !== "Autopilot") return false;
  return decision === "EXECUTE";
}

function humanReviewReason(receipt: Receipt) {
  if (receipt.decision === "PENDING_APPROVAL") return "Approval-First mode is holding this otherwise safe action for operator approval.";
  if (receipt.decision === "HUMAN_REVIEW") return receipt.whyNotActed ?? "The policy requires a human check before this action can proceed.";
  if (receipt.decision === "ESCALATE") return receipt.whyNotActed ?? "Escalation conditions were detected in the task.";
  return "Manager override is available for this drafted action.";
}

function suggestedAction(receipt: Receipt) {
  if (receipt.decision === "PENDING_APPROVAL") return "Approve to apply the prepared database update.";
  if (receipt.decision === "ESCALATE") return "Assign to senior support and send the drafted acknowledgement.";
  if (receipt.decision === "HUMAN_REVIEW") return "Request the missing vendor fields before completing onboarding.";
  return "Review the drafted response and approve only if the refund level is appropriate.";
}

function buildReceipt(task: Task, index: number, mode: ApprovalMode, rules: SOPRule[]): Receipt {
  const mock = decideWithMockAgent(task);
  const scores = { ...riskByTask[task.id], confidence: mock.confidence };
  const decision = enforceApprovalMode(mode, mock.decision, scores);
  const copy = copyForTask(task.id);
  const change = recordChanges[task.id];
  const signal = signalByTask[task.id];
  const whyNotActed =
    "whyNotActed" in copy && copy.whyNotActed !== undefined
      ? copy.whyNotActed
      : decision === "PENDING_APPROVAL"
        ? "Approval-First mode requires an operator to approve prepared changes before execution."
        : null;

  return {
    id: generateReceiptId(index),
    taskId: task.id,
    taskTitle: task.title,
    category: task.category,
    decision,
    humanSummary: copy.humanSummary,
    whyNotActed,
    actionTaken: actionByDecision[decision],
    evidenceUsed: evidenceByTask[task.id],
    policyApplied: policyForTask(task, rules),
    beforeState: { record: change.record, field: change.field, value: change.before },
    afterState: { record: change.record, field: change.field, value: change.after },
    confidence: scores.confidence,
    riskScores: scores,
    emotionSignal: signal.emotion,
    reputationRisk: signal.reputationRisk,
    humanReviewRequired: decision === "HUMAN_REVIEW" || decision === "ESCALATE" || decision === "PENDING_APPROVAL",
    rollbackAvailable: decision === "EXECUTE",
    rolledBack: false,
    requiresManagerOverride: task.id === "TASK-001",
    managerOverrideApproved: false,
    draftResponse: "draftResponse" in copy ? copy.draftResponse : null,
    agentNotes: "agentNotes" in copy ? copy.agentNotes : "Follow-up draft generated from SOP and task evidence.",
    suggestedRuleUpdate: null,
    correctionFeedback: null,
    timestamp: formatTimestamp(new Date(Date.now() + index * 12000))
  };
}

function buildReviewItem(receipt: Receipt): HumanReviewItem {
  return {
    id: `REV-${receipt.taskId}`,
    taskId: receipt.taskId,
    taskTitle: receipt.taskTitle,
    reason: humanReviewReason(receipt),
    suggestedAction: suggestedAction(receipt),
    draftResponse: receipt.draftResponse,
    emotionSignal: receipt.emotionSignal,
    reputationRisk: receipt.reputationRisk,
    riskScores: receipt.riskScores,
    status: "Pending"
  };
}

export function runOpsAgent({
  approvalMode,
  rules = sopRules,
  database = initialDatabaseState
}: {
  approvalMode: ApprovalMode;
  rules?: SOPRule[];
  database?: DatabaseState;
}): AgentOutput {
  let updatedDatabase = cloneDatabase(database);
  const receipts = seedTasks.map((task, index) => buildReceipt(task, index + 1, approvalMode, rules));

  receipts.forEach((receipt) => {
    if (shouldApplyDatabaseChange(approvalMode, receipt.decision)) {
      updatedDatabase = applyReceiptState(updatedDatabase, receipt, "after");
    }
  });

  const humanReviewItems = receipts
    .filter((receipt) => receipt.humanReviewRequired)
    .map((receipt) => buildReviewItem(receipt));

  const metrics = {
    tasksProcessed: receipts.length,
    timeSavedMinutes: 42,
    actionsExecuted: receipts.filter((receipt) => receipt.decision === "EXECUTE").length,
    humanReviewsRequired: humanReviewItems.length,
    breakdown: {
      executed: receipts.filter((receipt) => receipt.decision === "EXECUTE").length,
      drafted: receipts.filter((receipt) => receipt.decision === "DRAFT_ONLY").length,
      reviewed: receipts.filter((receipt) => receipt.decision === "HUMAN_REVIEW" || receipt.decision === "PENDING_APPROVAL").length,
      escalated: receipts.filter((receipt) => receipt.decision === "ESCALATE").length,
      rolledBack: receipts.filter((receipt) => receipt.rolledBack).length
    }
  };

  const activityLog = seedTasks.flatMap((task) =>
    timelineSteps.map((label, stepIndex) => ({
      id: `${task.id}-${stepIndex}`,
      taskId: task.id,
      label,
      status: "waiting" as const,
      timestamp: ""
    }))
  );

  return {
    receipts,
    humanReviewItems,
    metrics,
    activityLog,
    updatedDatabase
  };
}

export function previewSopEffect(rules: SOPRule[]) {
  return seedTasks.map((task) => {
    const base = decideWithMockAgent(task).decision;
    const rule = policyForTask(task, rules).toLowerCase();
    let newDecision: Decision = base;

    if (rule.length < 24 || rule.includes("manual") || rule.includes("manager approval required") || rule.includes("human approval")) {
      newDecision = task.urgency === "Critical" ? "ESCALATE" : "HUMAN_REVIEW";
    } else if (rule.includes("escalate") && (task.urgency === "Critical" || task.description.toLowerCase().includes("charge"))) {
      newDecision = "ESCALATE";
    } else if (
      (rule.includes("auto") || rule.includes("directly") || rule.includes("can be applied")) &&
      task.urgency !== "Critical" &&
      !task.description.toLowerCase().includes("missing")
    ) {
      newDecision = base === "HUMAN_REVIEW" ? "DRAFT_ONLY" : base;
    }

    return {
      task: `${task.id} ${task.title}`,
      previousDecision: base,
      newDecision
    };
  });
}

export function statusForReceipt(receipt: Receipt) {
  return decisionToStatus(receipt.decision);
}
