const { chromium } = require("playwright-core");

const chrome = "C:/Program Files/Google/Chrome/Application/chrome.exe";
const errors = [];
const observations = [];

function assert(condition, message) {
  if (!condition) throw new Error(message);
  observations.push(`PASS ${message}`);
}

async function main() {
  const browser = await chromium.launch({ headless: true, executablePath: chrome });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1200 } });

  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));

  await page.goto("http://127.0.0.1:3000", { waitUntil: "networkidle" });
  await page.screenshot({ path: "C:/tmp/receiptops-overview.png", fullPage: false });

  assert(await page.getByRole("heading", { name: "AI agents can do the work. ReceiptOps proves what they did." }).isVisible(), "overview product positioning visible");
  const header = page.locator("header");
  assert(await header.getByRole("link", { name: "Agent Cockpit", exact: true }).isVisible(), "official cockpit link visible");
  assert(await header.getByRole("link", { name: "Proof Receipts", exact: true }).isVisible(), "official receipts link visible");
  assert(await header.getByRole("link", { name: "Human Review", exact: true }).isVisible(), "official review link visible");
  assert(await header.getByRole("link", { name: "SOP Training", exact: true }).isVisible(), "official policy link visible");
  assert(await header.getByRole("link", { name: "Business Case", exact: true }).isVisible(), "official impact link visible");
  assert((await page.locator('header a[href="/script"]').count()) === 0, "script route is hidden from official navigation");

  await page.goto("http://127.0.0.1:3000/cockpit", { waitUntil: "networkidle" });
  await page.screenshot({ path: "C:/tmp/receiptops-initial.png", fullPage: false });

  assert(await page.getByRole("heading", { name: "Your AI agent took 47 actions this week. Can you explain any of them?" }).isVisible(), "hero headline visible");
  assert(await page.getByText("Customer Refund Request").isVisible(), "TASK-001 visible");
  assert(await page.getByText("Angry Customer / Double Charge").isVisible(), "TASK-005 visible");

  await page.locator("header").getByRole("button", { name: "Run Ops Agent" }).click();
  await page.locator("header").getByRole("button", { name: "Agent Running" }).waitFor({ state: "visible", timeout: 3000 });
  assert(!(await page.locator("header").getByRole("button", { name: "Agent Running" }).isEnabled()), "run button disables during run");
  try {
    await page.waitForFunction(() => document.body.innerText.includes("RCP-2024-0005"), null, { timeout: 20000 });
  } catch (error) {
    console.error(await page.locator("body").innerText({ timeout: 2000 }));
    throw error;
  }
  await page.waitForFunction(() => !document.body.innerText.includes("Agent Running"), null, { timeout: 10000 });

  assert(await page.getByText("The agent handled 5 tasks").isVisible(), "business impact narrative visible");
  assert((await page.getByText("Updated", { exact: true }).count()) >= 2, "at least two database rows visibly updated");
  assert(await page.getByText("Angry", { exact: true }).isVisible(), "TASK-005 Angry emotion visible");
  assert(await page.getByText("High rep risk", { exact: true }).isVisible(), "TASK-005 High reputation risk visible");
  assert((await page.locator('button:has-text("RCP-2024")').count()) >= 5, "five proof receipt previews generated");
  assert(await page.getByRole("heading", { name: "Proof That Travels With The Work" }).isVisible(), "trust stack value proposition visible");
  assert(await page.getByText("SOP-v3.0").isVisible(), "policy version visible in trust stack");
  assert(await page.getByRole("button", { name: "Export Audit Packet" }).isVisible(), "audit packet export visible");
  await page.getByRole("button", { name: "Export Audit Packet" }).click();
  assert(await page.getByRole("button", { name: "Audit Packet Ready" }).isVisible(), "audit packet export state updates");

  await page.locator('button:has-text("RCP-2024-0003")').click();
  assert(await page.getByRole("heading", { name: "What Happened" }).isVisible(), "receipt drawer opens with What Happened");
  assert(await page.getByRole("heading", { name: "Policy Applied" }).isVisible(), "receipt drawer shows policy applied");
  assert(await page.getByRole("heading", { name: "Before / After State" }).isVisible(), "receipt drawer shows before/after state");
  assert(await page.getByRole("heading", { name: "Receipt Integrity" }).isVisible(), "receipt drawer shows integrity metadata");
  assert(await page.getByRole("button", { name: "Replay Decision" }).isVisible(), "decision replay button visible");
  assert(await page.locator("aside").getByRole("button", { name: "Copy Share Link" }).isVisible(), "simulated share link visible");
  await page.locator("aside").getByRole("button", { name: "Copy Share Link" }).click();
  assert(await page.getByText("Share link copied (simulated).").isVisible(), "simulated share link state updates");
  assert(await page.locator("aside").getByRole("button", { name: "Rollback", exact: true }).isVisible(), "rollback button visible for executed receipt");
  await page.locator("aside").getByRole("button", { name: "Correct", exact: true }).click();
  await page.locator("aside").getByRole("button", { name: "Rollback", exact: true }).click();
  try {
    await page.waitForFunction(() => Array.from(document.querySelectorAll("aside")).some((node) => node.textContent?.includes("Rolled Back")), null, { timeout: 3000 });
  } catch (error) {
    console.error(await page.locator("aside").filter({ hasText: "Receipt Integrity" }).innerText({ timeout: 2000 }));
    throw error;
  }
  assert(await page.locator("aside").filter({ hasText: "Receipt Integrity" }).getByRole("button", { name: "Rolled Back", exact: true }).isVisible(), "rollback updates receipt state");
  await page.getByRole("button", { name: "Close", exact: true }).click();
  assert(await page.getByText("Catalog Ops rule suggestion from TASK-003").isVisible(), "human correction generated rule suggestion");

  await page.getByRole("button", { name: "Products", exact: true }).click();
  assert(await page.getByText("Rollback TASK-003").isVisible(), "rollback restores product database row marker");
  assert((await page.getByText("$3.90", { exact: true }).count()) >= 2, "rollback restores product price");

  await page.locator('button:has-text("RCP-2024-0001")').click();
  assert(await page.getByRole("button", { name: "Manager Override" }).isVisible(), "manager override visible on TASK-001 receipt");
  await page.getByRole("button", { name: "Close", exact: true }).click();

  const textareas = page.locator("textarea");
  if ((await textareas.count()) === 0) {
    await page.getByText("Business SOP").click();
  }
  assert((await textareas.count()) >= 5, "five SOP text areas visible");
  await textareas.nth(0).fill("Orders delivered late require manager approval required before any automatic refund.");
  await page.getByRole("button", { name: "Preview Effect" }).click();
  assert(await page.getByText("Previous Decision").isVisible(), "SOP preview previous decision column visible");
  assert(await page.getByText("New Decision").isVisible(), "SOP preview new decision column visible");

  await page.locator("header").getByRole("button", { name: "Reset", exact: true }).click();
  assert((await page.getByText("RCP-2024-0001").count()) === 0, "reset clears receipts");
  assert((await page.getByText("Pending").count()) >= 5, "reset restores pending inbox statuses");

  await page.getByRole("button", { name: "Approval-First" }).click();
  await page.locator("header").getByRole("button", { name: "Run Ops Agent" }).click();
  try {
    await page.waitForFunction(() => document.body.innerText.includes("RCP-2024-0005"), null, { timeout: 20000 });
  } catch (error) {
    console.error(await page.locator("body").innerText({ timeout: 2000 }));
    throw error;
  }
  assert((await page.getByText("Pending Approval").count()) >= 2, "Approval-First produces pending approvals");
  assert((await page.getByText("Updated", { exact: true }).count()) === 0, "Approval-First does not auto-update database rows");

  await page.screenshot({ path: "C:/tmp/receiptops-verified.png", fullPage: false });
  await page.goto("http://127.0.0.1:3000/script", { waitUntil: "networkidle" });
  assert(await page.getByRole("heading", { name: "3-Minute Script" }).isVisible(), "hidden script page loads at /script");
  assert(await page.getByText("Open with the real tension").isVisible(), "script content visible on /script");

  for (const route of [
    ["/receipts", "The receipt is the trust layer."],
    ["/review", "The agent should know when to stop."],
    ["/policy", "Train the policy, not a prompt."],
    ["/impact", "The buyer is not paying for AI. They are paying for accountable work."]
  ]) {
    await page.goto(`http://127.0.0.1:3000${route[0]}`, { waitUntil: "networkidle" });
    assert(await page.getByRole("heading", { name: route[1] }).isVisible(), `${route[0]} scenario page visible`);
    assert((await page.locator('header a[href="/script"]').count()) === 0, `${route[0]} does not expose script link`);
  }

  if (errors.length > 0) {
    console.error(`Captured console errors:\n${errors.join("\n")}`);
  }
  assert(errors.length === 0, "no unhandled browser console errors");
  await browser.close();
  console.log(observations.join("\n"));
}

main().catch((error) => {
  console.error(error.stack || error.message);
  process.exit(1);
});
