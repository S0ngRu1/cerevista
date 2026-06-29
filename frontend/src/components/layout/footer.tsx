import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[var(--primary)] text-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl tracking-tight">CereVista</p>
          <p className="mt-3 max-w-sm text-sm text-white/70">
            AI-assisted CT interpretation for faster clinical decisions and
            clearer neurological insight.
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">Product</p>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li><Link href="/analyze" className="hover:text-white">Analyze CT</Link></li>
            <li><Link href="/dashboard" className="hover:text-white">Dashboard</Link></li>
            <li><Link href="/#features" className="hover:text-white">Modules</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/50">Contact</p>
          <p className="mt-4 text-sm text-white/80">clinical@cerevista.ai</p>
          <p className="mt-1 text-sm text-white/60">Research use only — not for clinical diagnosis</p>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} CereVista
      </div>
    </footer>
  );
}
