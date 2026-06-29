const stages = [
  {
    step: "Stage 1",
    title: "Neurological assessment",
    description: "NIHSS scoring and clinical triage at presentation.",
  },
  {
    step: "Stage 2",
    title: "Non-contrast CT (NCCT)",
    description: "AI analysis on NCCT — available in every hospital worldwide.",
    highlight: true,
  },
  {
    step: "Stage 3",
    title: "Contrast CT (CTA/CTP)",
    description: "Optional advanced imaging when clinically indicated.",
  },
  {
    step: "Stage 4",
    title: "Endovascular treatment",
    description: "Coordinated team response for thrombectomy decisions.",
  },
];

export function WorkflowStages() {
  return (
    <section id="workflow" className="bg-[var(--pale-green)] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-[var(--deep-green)]">
          Clinical pathway
        </p>
        <h2 className="font-display mt-4 max-w-3xl text-4xl tracking-tight text-[var(--ink)] md:text-5xl">
          Accelerating stroke treatment with AI-enhanced decision-making
        </h2>
        <p className="mt-4 max-w-2xl text-lg text-[var(--body-muted)]">
          Based on NCCT — the simplest imaging method available globally.
        </p>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stages.map((stage) => (
            <article
              key={stage.step}
              className={`rounded-lg p-6 ${
                stage.highlight
                  ? "bg-[var(--deep-green)] text-white"
                  : "bg-white text-[var(--ink)]"
              }`}
            >
              <p className="font-mono text-xs uppercase tracking-widest opacity-70">
                {stage.step}
              </p>
              <h3 className="mt-3 text-xl font-medium tracking-tight">{stage.title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-80">{stage.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
