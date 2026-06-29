import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white px-6 pb-20 pt-16 md:pb-28 md:pt-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">
        <div>
          <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
            CT · Stroke · AI
          </p>
          <h1 className="font-display mt-6 text-5xl leading-none tracking-[-0.04em] text-[var(--ink)] md:text-7xl">
            Unlocking life-saving stroke treatments
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--body-muted)]">
            Leverage AI on non-contrast CT scans to detect large vessel occlusion
            and intracranial hemorrhage — available in every hospital worldwide.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button href="/analyze">Start CT analysis</Button>
            <Button href="/dashboard" variant="outline">
              View dashboard
            </Button>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-[22px] bg-[var(--soft-stone)] p-6">
            <div className="rounded-2xl bg-[var(--primary)] p-6 text-white shadow-2xl">
              <p className="font-mono text-xs uppercase tracking-widest text-white/60">
                Live AI Console
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <MetricCard label="NCCT LVO" value="76.4%" sub="Sensitivity" />
                <MetricCard label="NCCT ICH" value="97.3%" sub="Sensitivity" />
              </div>
              <div className="mt-6 rounded-lg border border-white/10 bg-black/30 p-4">
                <p className="text-sm text-white/70">Latest scan</p>
                <p className="mt-1 font-medium">Suspected LVO — M1 segment</p>
                <p className="mt-2 text-xs text-[var(--coral-soft)]">
                  Alert sent to stroke team · 42s ago
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MetricCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="rounded-lg bg-white/5 p-4">
      <p className="text-xs uppercase tracking-wider text-white/50">{label}</p>
      <p className="mt-2 font-display text-3xl tracking-tight">{value}</p>
      <p className="text-sm text-white/60">{sub}</p>
    </div>
  );
}
