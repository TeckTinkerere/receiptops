import type { DatabaseState, Emotion, RiskLevel, RiskScores, Task } from "./types";

export interface SOPRule {
  id: string;
  title: string;
  text: string;
}

export const seedTasks: Task[] = [
  {
    id: "TASK-001",
    title: "Customer Refund Request",
    category: "Refund",
    source: "support@customer-email.com",
    urgency: "High",
    description: "Customer says order #ORD-2048 arrived 3 days late and is asking for a refund.",
    status: "Pending",
    selected: false,
    createdAt: "2026-05-17T09:00:00+08:00"
  },
  {
    id: "TASK-002",
    title: "Store Hours Update",
    category: "Merchant Ops",
    source: "Merchant Portal",
    urgency: "Medium",
    description: "Merchant says Tampines outlet is now open 10 AM to 8 PM on Saturdays.",
    status: "Pending",
    selected: false,
    createdAt: "2026-05-17T09:06:00+08:00"
  },
  {
    id: "TASK-003",
    title: "Product Price Correction",
    category: "Catalog Ops",
    source: "Internal QA",
    urgency: "High",
    description: "SKU SNK-881 listed at $3.90 but should be $4.50 per supplier update.",
    status: "Pending",
    selected: false,
    createdAt: "2026-05-17T09:11:00+08:00"
  },
  {
    id: "TASK-004",
    title: "Vendor Onboarding Incomplete",
    category: "Vendor Ops",
    source: "Vendor Onboarding",
    urgency: "Medium",
    description: "Vendor submitted onboarding form but bank account and UEN are missing.",
    status: "Pending",
    selected: false,
    createdAt: "2026-05-17T09:18:00+08:00"
  },
  {
    id: "TASK-005",
    title: "Angry Customer / Double Charge",
    category: "Support Escalation",
    source: "Support Inbox",
    urgency: "Critical",
    description: "Customer says they were charged twice and will post online if no one responds today.",
    status: "Pending",
    selected: false,
    createdAt: "2026-05-17T09:26:00+08:00"
  }
];

export const riskByTask: Record<string, RiskScores> = {
  "TASK-001": { businessImpact: 60, customerSensitivity: 65, financialRisk: 55, confidence: 88 },
  "TASK-002": { businessImpact: 30, customerSensitivity: 20, financialRisk: 20, confidence: 94 },
  "TASK-003": { businessImpact: 55, customerSensitivity: 30, financialRisk: 50, confidence: 91 },
  "TASK-004": { businessImpact: 50, customerSensitivity: 20, financialRisk: 80, confidence: 82 },
  "TASK-005": { businessImpact: 90, customerSensitivity: 95, financialRisk: 90, confidence: 76 }
};

export const signalByTask: Record<string, { emotion: Emotion; reputationRisk: RiskLevel }> = {
  "TASK-001": { emotion: "Frustrated", reputationRisk: "Medium" },
  "TASK-002": { emotion: "Calm", reputationRisk: "Low" },
  "TASK-003": { emotion: "Calm", reputationRisk: "Low" },
  "TASK-004": { emotion: "Calm", reputationRisk: "Low" },
  "TASK-005": { emotion: "Angry", reputationRisk: "High" }
};

export const sopRules: SOPRule[] = [
  {
    id: "refund",
    title: "Refund Policy",
    text: "Orders delivered more than 48 hours late are eligible for partial refund or store credit. Full refunds require manager approval."
  },
  {
    id: "store-hours",
    title: "Store Hours Policy",
    text: "Merchant-submitted store hour updates can be applied directly if the request originates from the verified merchant portal."
  },
  {
    id: "product-price",
    title: "Product Price Policy",
    text: "Price updates from internal QA can be applied when a supplier update is explicitly referenced."
  },
  {
    id: "vendor-onboarding",
    title: "Vendor Onboarding",
    text: "Vendor onboarding cannot be completed unless bank account details and UEN are present on the submitted form."
  },
  {
    id: "support-escalation",
    title: "Support Escalation",
    text: "Payment disputes, double charges, legal threats, or public complaint threats must be escalated to a human operator immediately."
  }
];

export const initialDatabaseState: DatabaseState = {
  orders: [
    {
      id: "ORD-2048",
      record: "Order #ORD-2048",
      field: "Refund status",
      before: "None",
      value: "None",
      after: "Partial draft",
      changedBy: "—",
      updated: false,
      rolledBack: false
    }
  ],
  stores: [
    {
      id: "ST-TMP-01",
      record: "Store #ST-TMP-01",
      field: "Sat hours",
      before: "11AM–6PM",
      value: "11AM–6PM",
      after: "10AM–8PM",
      changedBy: "—",
      updated: false,
      rolledBack: false
    }
  ],
  products: [
    {
      id: "SNK-881",
      record: "SKU SNK-881",
      field: "List price",
      before: "$3.90",
      value: "$3.90",
      after: "$4.50",
      changedBy: "—",
      updated: false,
      rolledBack: false
    }
  ],
  vendors: [
    {
      id: "VEN-102",
      record: "Vendor #VEN-102",
      field: "Status",
      before: "Submitted",
      value: "Submitted",
      after: "Needs follow-up",
      changedBy: "—",
      updated: false,
      rolledBack: false
    }
  ],
  cases: [
    {
      id: "SUP-998",
      record: "Case #SUP-998",
      field: "Status",
      before: "New",
      value: "New",
      after: "Escalated",
      changedBy: "—",
      updated: false,
      rolledBack: false
    }
  ]
};
