export type Urgency = "Low" | "Medium" | "High" | "Critical";
export type Status =
  | "Pending"
  | "Processing"
  | "Executed"
  | "Drafted"
  | "Needs Review"
  | "Escalated"
  | "Rolled Back"
  | "Pending Approval";
export type Decision = "EXECUTE" | "DRAFT_ONLY" | "HUMAN_REVIEW" | "ESCALATE" | "PENDING_APPROVAL";
export type ApprovalMode = "Autopilot" | "Approval-First" | "Manual";
export type Emotion = "Calm" | "Frustrated" | "Angry" | "Urgent" | "Reputation Risk" | null;
export type RiskLevel = "Low" | "Medium" | "High";
export type Correction = "Correct" | "Wrong" | "Too Risky" | "Too Cautious";

export interface Task {
  id: string;
  title: string;
  category: string;
  source: string;
  urgency: Urgency;
  description: string;
  status: Status;
  selected: boolean;
  createdAt: string;
}

export interface RiskScores {
  businessImpact: number;
  customerSensitivity: number;
  financialRisk: number;
  confidence: number;
}

export interface Receipt {
  id: string;
  taskId: string;
  taskTitle: string;
  category: string;
  decision: Decision;
  humanSummary: string;
  whyNotActed: string | null;
  actionTaken: string;
  evidenceUsed: string[];
  policyApplied: string;
  beforeState: Record<string, unknown>;
  afterState: Record<string, unknown>;
  confidence: number;
  riskScores: RiskScores;
  emotionSignal: Emotion;
  reputationRisk: RiskLevel;
  humanReviewRequired: boolean;
  rollbackAvailable: boolean;
  rolledBack: boolean;
  requiresManagerOverride: boolean;
  managerOverrideApproved: boolean;
  draftResponse: string | null;
  agentNotes: string;
  suggestedRuleUpdate: string | null;
  correctionFeedback: Correction | null;
  timestamp: string;
}

export interface HumanReviewItem {
  id: string;
  taskId: string;
  taskTitle: string;
  reason: string;
  suggestedAction: string;
  draftResponse: string | null;
  emotionSignal: Emotion;
  reputationRisk: RiskLevel;
  riskScores: RiskScores;
  status: "Pending" | "Approved" | "Dismissed";
}

export interface ActivityEvent {
  id: string;
  taskId: string;
  label: string;
  status: "waiting" | "running" | "done" | "error";
  timestamp: string;
}

export interface Metrics {
  tasksProcessed: number;
  timeSavedMinutes: number;
  actionsExecuted: number;
  humanReviewsRequired: number;
  breakdown: {
    executed: number;
    drafted: number;
    reviewed: number;
    escalated: number;
    rolledBack: number;
  };
}

export interface DatabaseState {
  orders: Record<string, unknown>[];
  stores: Record<string, unknown>[];
  products: Record<string, unknown>[];
  vendors: Record<string, unknown>[];
  cases: Record<string, unknown>[];
}

export interface RuleCorrection {
  taskId: string;
  feedback: Correction;
  suggested: string;
  timestamp: string;
}

export interface AgentOutput {
  receipts: Receipt[];
  humanReviewItems: HumanReviewItem[];
  metrics: Metrics;
  activityLog: ActivityEvent[];
  updatedDatabase: DatabaseState;
}
