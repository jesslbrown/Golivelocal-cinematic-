const steps = [
  {
    step: "01",
    title: "Brand Extraction",
    description:
      "We study your current website, your brand identity, your services, and your audience. We figure out what makes your business recognizable — and what's holding it back.",
    accent: "from-indigo-500/20 to-transparent",
  },
  {
    step: "02",
    title: "Cinematic Redesign",
    description:
      "We rebuild your homepage from scratch with premium visual design, persuasive copy hierarchy, strategic CTA placement, and mobile-first layouts that convert.",
    accent: "from-violet-500/20 to-transparent",
  },
  {
    step: "03",
    title: "Review & Refine",
    description:
      "You review the new design. We refine until it feels perfect — still your brand, but dramatically more polished, credible, and effective.",
    accent: "from-purple-500/20 to-transparent",
  },
  {
    step: "04",
    title: "Go Live",
    description:
      "We launch your new site, optimized for speed, SEO, and conversions. Your business goes live with a website that actually works as hard as you do.",
    accent: "from-fuchsia-500/20 to-transparent",
  },
];

export default function Process() {
  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="section-divider" />
      <div className="relative mx-auto max-w-7xl px-4 pt-24 sm:px-6 sm:pt-32 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            How It Works
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            From outdated to outstanding
            <br />
            <span className="text-gradient">in four steps</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            Simple process. Dramatic results.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 sm:mt-20">
          <div className="grid gap-8 lg:grid-cols-4">
            {steps.map((item, i) => (
              <div key={i} className="relative group">
                {/* Connector line (desktop) */}
                {i < steps.length - 1 && (
                  <div className="absolute top-14 left-[calc(50%+40px)] right-0 hidden h-px bg-gradient-to-r from-accent/20 to-transparent lg:block" />
                )}

                <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/50 p-8 card-hover">
                  {/* Glow */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-32 bg-gradient-to-b ${item.accent} opacity-0 group-hover:opacity-100 transition-opacity`}
                  />

                  <div className="relative">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-accent/20 bg-accent/10 text-sm font-bold text-accent-light">
                      {item.step}
                    </div>
                    <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
