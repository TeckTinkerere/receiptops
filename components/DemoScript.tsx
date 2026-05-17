import Link from "next/link";

const script = [
  {
    time: "0:00 - 0:20",
    route: "/",
    title: "Frame the product",
    body:
      "Open on the overview. Say: AI agents can already do operations work. The missing layer is proof. ReceiptOps shows what happened, why it happened, who should review it, and how to reverse it."
  },
  {
    time: "0:20 - 0:40",
    route: "/cockpit",
    title: "Enter the agent cockpit",
    body:
      "Move into the live workflow. Point out the approval mode control, agent profile dropdowns, inbox filters, timeline, database, receipts, review queue, SOP panel, and impact summary. This is not an information page; it is the operator cockpit."
  },
  {
    time: "0:40 - 1:15",
    route: "/cockpit",
    title: "Run the agent",
    body:
      "Click Run Ops Agent. Narrate the timeline: reading task context, checking SOP, scoring risk, deciding, applying safe actions, generating receipts. Point to the store-hours and product-price rows updating, then point to review items where the agent refused to act automatically."
  },
  {
    time: "1:15 - 1:45",
    route: "/receipts",
    title: "Explain proof receipts",
    body:
      "Open TASK-003 in the cockpit if you want the drawer, or use the receipts page for a cleaner explanation. Say: this is not a log. It is a receipt with What Happened, evidence, policy applied, confidence, before/after state, receipt integrity, and rollback."
  },
  {
    time: "1:45 - 2:10",
    route: "/review",
    title: "Show human review",
    body:
      "Show TASK-005. The customer says double charge and threatens to post publicly, so the agent flags Angry emotion and High reputation risk. It drafts a response, escalates, and documents why it did not act. The key line: inaction is also a documented decision."
  },
  {
    time: "2:10 - 2:35",
    route: "/policy",
    title: "Show operator training",
    body:
      "Show SOP Training. Operators edit plain-language policies, preview previous vs new decisions, and save human corrections as policy suggestions. This is how the system gets safer without asking business users to tune prompts."
  },
  {
    time: "2:35 - 3:00",
    route: "/impact",
    title: "Close on why this wins",
    body:
      "Close on Business Case. Say: operations teams are not paying for AI novelty; they are paying for accountable work. ReceiptOps saves time, prevents risky silent actions, creates compliance proof, and makes AI automation safe enough to use at scale."
  }
];

export function DemoScript({ defaultOpen = false }: { defaultOpen?: boolean }) {
  return (
    <details className="rounded-lg border border-borderWarm bg-card p-4 shadow-sm" open={defaultOpen}>
      <summary className="cursor-pointer font-display text-2xl font-semibold">3-Minute Demo Script</summary>
      <div className="mt-5 space-y-4 border-l-2 border-amber pl-4">
        {script.map((line, index) => (
          <article key={line.time} className="grid gap-2 md:grid-cols-[120px_1fr]">
            <div className="font-mono text-xs font-bold text-amberDark">{String(index + 1).padStart(2, "0")} · {line.time}</div>
            <div>
              <div className="flex flex-wrap items-baseline gap-2">
                <h3 className="font-display text-xl font-semibold">{line.title}</h3>
                <Link href={line.route} className="font-mono text-xs font-bold text-amberDark underline decoration-dotted underline-offset-4">
                  [show {line.route}: {line.title}]
                </Link>
              </div>
              <p className="text-sm text-muted">{line.body}</p>
            </div>
          </article>
        ))}
      </div>
    </details>
  );
}
