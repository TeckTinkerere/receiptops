import { DemoScript } from "../../components/DemoScript";

export default function ScriptPage() {
  return (
    <main className="min-h-screen px-4 py-8 md:px-6">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-amberDark">ReceiptOps demo room</p>
        <h1 className="mt-2 font-display text-5xl font-semibold leading-tight text-ink">3-Minute Script</h1>
        <p className="mt-3 max-w-2xl text-muted">
          Stage directions for the new multi-page demo. Use the bracketed links beside each step to jump to the exact page to show.
        </p>
        <div className="mt-8">
          <DemoScript defaultOpen />
        </div>
      </div>
    </main>
  );
}
