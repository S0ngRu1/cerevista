import { Button } from "@/components/ui/button";

export function CtaBand() {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[22px] bg-[var(--dark-navy)] px-8 py-16 text-white md:px-16">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-white/50">
          Get started
        </p>
        <h2 className="font-display mt-4 max-w-2xl text-4xl tracking-tight md:text-5xl">
          Discover how AI-assisted CT can support your stroke team
        </h2>
        <p className="mt-4 max-w-xl text-white/70">
          Upload a CT scan, receive structured findings, and coordinate with your
          clinical team — all in one platform.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="/analyze">Analyze a scan</Button>
          <Button href="/dashboard" variant="outline" className="border-white/20 bg-transparent text-white hover:border-white">
            Open dashboard
          </Button>
        </div>
      </div>
    </section>
  );
}
