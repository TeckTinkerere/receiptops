import type { Decision, Task } from "./types";

export interface MockDecision {
  decision: Decision;
  confidence: number;
}

export function decideWithMockAgent(task: Task): MockDecision {
  const description = task.description.toLowerCase();
  const source = task.source.toLowerCase();

  if (task.category === "Refund" && description.includes("late")) {
    return { decision: "DRAFT_ONLY", confidence: 88 };
  }

  if (task.category === "Merchant Ops" && source.includes("portal")) {
    return { decision: "EXECUTE", confidence: 94 };
  }

  if (task.category === "Catalog Ops" && description.includes("supplier")) {
    return { decision: "EXECUTE", confidence: 91 };
  }

  if (task.category === "Vendor Ops" && description.includes("missing")) {
    return { decision: "HUMAN_REVIEW", confidence: 82 };
  }

  if (task.urgency === "Critical" || description.includes("charge") || description.includes("complaint")) {
    return { decision: "ESCALATE", confidence: 76 };
  }

  return { decision: "HUMAN_REVIEW", confidence: 68 };
}
