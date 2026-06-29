const testimonials = [
  {
    quote:
      "AI on NCCT enables the earliest possible diagnosis for indicating thrombectomy. Essential when every second matters.",
    author: "Dr. Sarah Chen",
    role: "Director, Stroke Network — Metro Health",
  },
  {
    quote:
      "The simplest, fastest imaging modalities for selecting acute stroke patients are the most effective. This platform points in that direction.",
    author: "Dr. James Rivera",
    role: "Chair of Neurology — University Hospital",
  },
];

export function Testimonials() {
  return (
    <section className="bg-[var(--soft-stone)] px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="font-display text-4xl tracking-tight text-[var(--ink)]">
          Hearing it from pioneers
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <blockquote
              key={item.author}
              className="rounded-lg bg-white p-8"
            >
              <p className="text-lg leading-relaxed text-[var(--ink)]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6">
                <p className="font-medium">{item.author}</p>
                <p className="text-sm text-[var(--muted)]">{item.role}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
