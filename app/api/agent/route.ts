import { NextResponse } from "next/server";
import { runOpsAgent } from "../../../lib/agent";
import { callViaChatGPTSession } from "../../../lib/chatgptSession";
import { initialDatabaseState, seedTasks, sopRules } from "../../../lib/seedData";
import type { AgentOutput, ApprovalMode, DatabaseState, Receipt } from "../../../lib/types";
import { receiptCollection } from "../../../lib/utils";

const SYSTEM = `
You are an operations agent for a business workflow system.
Given a task, a relevant business record, and a policy ruleset,
decide how to handle the task. Return ONLY valid JSON matching
the schema provided. Do not explain. Do not add prose.`;

function isAgentOutput(value: unknown, expected?: AgentOutput): value is AgentOutput {
  if (!value || typeof value !== "object") return false;
  const output = value as Partial<AgentOutput>;
  const metrics = output.metrics;
  const database = output.updatedDatabase;
  const shapeOk =
    Array.isArray(output.receipts) &&
    output.receipts.length === seedTasks.length &&
    output.receipts.every(isReceipt) &&
    Array.isArray(output.humanReviewItems) &&
    Boolean(metrics) &&
    typeof metrics?.tasksProcessed === "number" &&
    typeof metrics?.breakdown?.executed === "number" &&
    Boolean(database) &&
    Array.isArray(database?.orders) &&
    Array.isArray(database?.stores) &&
    Array.isArray(database?.products) &&
    Array.isArray(database?.vendors) &&
    Array.isArray(database?.cases);

  if (!shapeOk) return false;
  if (!expected) return true;

  const receiptIds = new Set(output.receipts?.map((receipt) => receipt.taskId));
  const seededIdsMatch = seedTasks.every((task) => receiptIds.has(task.id));
  const decisionsMatch = expected.receipts.every((expectedReceipt) => {
    const candidate = output.receipts?.find((receipt) => receipt.taskId === expectedReceipt.taskId);
    return candidate?.decision === expectedReceipt.decision;
  });

  return (
    seededIdsMatch &&
    decisionsMatch &&
    output.metrics?.tasksProcessed === expected.metrics.tasksProcessed &&
    output.metrics?.breakdown?.executed === expected.metrics.breakdown.executed &&
    output.metrics?.breakdown?.drafted === expected.metrics.breakdown.drafted &&
    output.metrics?.breakdown?.reviewed === expected.metrics.breakdown.reviewed &&
    output.metrics?.breakdown?.escalated === expected.metrics.breakdown.escalated
  );
}

function isReceipt(value: unknown): value is Receipt {
  if (!value || typeof value !== "object") return false;
  const receipt = value as Partial<Receipt>;
  return (
    typeof receipt.id === "string" &&
    typeof receipt.taskId === "string" &&
    typeof receipt.taskTitle === "string" &&
    typeof receipt.humanSummary === "string" &&
    typeof receipt.actionTaken === "string" &&
    Array.isArray(receipt.evidenceUsed) &&
    typeof receipt.policyApplied === "string" &&
    Boolean(receipt.beforeState) &&
    Boolean(receipt.afterState) &&
    typeof receipt.confidence === "number" &&
    Boolean(receipt.riskScores) &&
    typeof receipt.timestamp === "string"
  );
}

function parseAgentOutput(text: string | null, expected: AgentOutput): AgentOutput | null {
  if (!text) return null;
  try {
    const parsed = JSON.parse(text);
    return isAgentOutput(parsed, expected) ? parsed : null;
  } catch {
    return null;
  }
}

async function callOpenAI(prompt: string) {
  if (!process.env.OPENAI_API_KEY) return null;
  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        response_format: { type: "json_object" },
        max_tokens: 4000,
        messages: [
          { role: "system", content: SYSTEM },
          { role: "user", content: prompt }
        ]
      })
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { choices?: { message?: { content?: string } }[] };
    return data.choices?.[0]?.message?.content ?? null;
  } catch (error) {
    console.warn("[ReceiptOps] OpenAI REST route failed:", error);
    return null;
  }
}

async function callAnthropic(prompt: string) {
  if (!process.env.ANTHROPIC_API_KEY) return null;
  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01"
      },
      body: JSON.stringify({
        model: "claude-haiku-4-5",
        max_tokens: 4000,
        system: SYSTEM,
        messages: [{ role: "user", content: `${prompt}\nReturn JSON only.` }]
      })
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { content?: { type: string; text?: string }[] };
    return data.content?.find((item) => item.type === "text")?.text ?? null;
  } catch (error) {
    console.warn("[ReceiptOps] Anthropic route failed:", error);
    return null;
  }
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    approvalMode?: ApprovalMode;
    rules?: typeof sopRules;
    database?: DatabaseState;
  };

  const approvalMode = body.approvalMode ?? "Autopilot";
  const rules = body.rules ?? sopRules;
  const database = body.database ?? initialDatabaseState;
  const deterministicOutput = runOpsAgent({ approvalMode, rules, database });
  const taskPayload = seedTasks.map((task) => ({
    taskId: task.id,
    category: task.category,
    description: task.description,
    urgency: task.urgency,
    source: task.source,
    record: database[receiptCollection(task.id)][0],
    sop: rules.find((rule) => {
      if (task.category === "Refund") return rule.title === "Refund Policy";
      if (task.category === "Merchant Ops") return rule.title === "Store Hours Policy";
      if (task.category === "Catalog Ops") return rule.title === "Product Price Policy";
      if (task.category === "Vendor Ops") return rule.title === "Vendor Onboarding";
      return rule.title === "Support Escalation";
    })?.text
  }));
  const prompt = JSON.stringify({
    approvalMode,
    tasks: taskPayload,
    schema:
      "Return one JSON object matching AgentOutput. Each receipt must include every Receipt field: id, taskId, taskTitle, category, decision, humanSummary, whyNotActed, actionTaken, evidenceUsed, policyApplied, beforeState, afterState, confidence, riskScores, emotionSignal, reputationRisk, humanReviewRequired, rollbackAvailable, rolledBack, requiresManagerOverride, managerOverrideApproved, draftResponse, agentNotes, suggestedRuleUpdate, correctionFeedback, timestamp."
  });

  const sessionOutput = parseAgentOutput(await callViaChatGPTSession(prompt), deterministicOutput);
  if (sessionOutput) return NextResponse.json(sessionOutput);

  const openAIOutput = parseAgentOutput(await callOpenAI(prompt), deterministicOutput);
  if (openAIOutput) return NextResponse.json(openAIOutput);

  const anthropicOutput = parseAgentOutput(await callAnthropic(prompt), deterministicOutput);
  if (anthropicOutput) return NextResponse.json(anthropicOutput);

  return NextResponse.json(deterministicOutput);
}
