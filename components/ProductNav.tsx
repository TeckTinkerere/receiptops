import Link from "next/link";

const links = [
  { href: "/", label: "Overview" },
  { href: "/cockpit", label: "Agent Cockpit" },
  { href: "/receipts", label: "Proof Receipts" },
  { href: "/review", label: "Human Review" },
  { href: "/policy", label: "SOP Training" },
  { href: "/impact", label: "Business Case" }
];

export function ProductNav() {
  return (
    <header className="sticky top-0 z-40 border-b border-borderWarm/90 bg-[rgba(250,250,247,0.9)] backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-3 md:flex-row md:items-center md:justify-between md:px-6">
        <Link href="/" className="font-display text-2xl font-bold tracking-normal text-ink">
          Receipt<span className="text-amber">Ops.</span>
        </Link>
        <nav className="flex flex-wrap gap-2" aria-label="Product sections">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded-lg border border-borderWarm bg-white px-3 py-2 text-sm font-bold text-muted transition hover:border-amber hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
