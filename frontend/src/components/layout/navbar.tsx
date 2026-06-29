import Link from "next/link";
import { Activity } from "lucide-react";

import { Button } from "@/components/ui/button";

const links = [
  { href: "/#workflow", label: "Workflow" },
  { href: "/#features", label: "Features" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--hairline)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
            <Activity className="h-4 w-4" />
          </span>
          <span className="font-display text-lg tracking-tight text-[var(--ink)]">
            CereVista
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--body-muted)] transition hover:text-[var(--ink)]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button href="/analyze" variant="secondary" className="hidden sm:inline-flex">
            New Analysis
          </Button>
          <Button href="/analyze">Book a demo</Button>
        </div>
      </div>
    </header>
  );
}
