import { Bell, Brain, Image, Users } from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "NCCT LVO Detection",
    description:
      "Accurately detect large vessel occlusions on non-contrast CT for timely thrombectomy decisions.",
    metric: "76.4% sensitivity · 91.1% specificity",
  },
  {
    icon: Image,
    title: "NCCT ICH Detection",
    description:
      "Identify intracranial hemorrhage patterns to avoid contraindicated reperfusion therapy.",
    metric: "97.3% sensitivity · 99.4% specificity",
  },
  {
    icon: Bell,
    title: "AI Alerts",
    description:
      "Receive critical findings when on call — integrated with team coordination workflows.",
    metric: "Sub-minute notification",
  },
  {
    icon: Users,
    title: "Team Coordination",
    description:
      "Share results, communicate with stroke teams, and review imaging in one workspace.",
    metric: "Multi-site ready",
  },
];

export function Features() {
  return (
    <section id="features" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--muted)]">
          Modules
        </p>
        <h2 className="font-display mt-4 text-4xl tracking-tight text-[var(--ink)] md:text-5xl">
          Discover how our solution benefits you
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {features.map((feature) => (
            <article
              key={feature.title}
              className="rounded-lg border border-[var(--card-border)] bg-white p-8 transition hover:shadow-lg"
            >
              <feature.icon className="h-6 w-6 text-[var(--deep-green)]" />
              <h3 className="mt-4 text-2xl tracking-tight text-[var(--ink)]">
                {feature.title}
              </h3>
              <p className="mt-3 leading-relaxed text-[var(--body-muted)]">
                {feature.description}
              </p>
              <p className="mt-4 font-mono text-sm text-[var(--coral)]">{feature.metric}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
