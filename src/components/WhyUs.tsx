const differentiators = [
  {
    number: "01",
    title: "We don't do templates",
    description:
      "Every site is custom-built around your brand. We study your business, your audience, and your competitors — then build something that actually converts.",
  },
  {
    number: "02",
    title: "Your brand stays recognizable",
    description:
      "We don't strip away what makes you, you. We preserve your colors, your voice, your identity — and make it look ten times more premium.",
  },
  {
    number: "03",
    title: "Built to generate leads",
    description:
      "Every section, every headline, every button is placed with conversion in mind. Phone calls, form fills, bookings — that's the metric that matters.",
  },
  {
    number: "04",
    title: "Cinematic, not gimmicky",
    description:
      "Premium design that feels dramatic and intentional without cheesy animations or unusable effects. Polished enough for a portfolio, practical enough to sell.",
  },
  {
    number: "05",
    title: "Fast and SEO-ready",
    description:
      "Clean code, semantic structure, fast load times, mobile-first layouts. Built to rank and built to perform from day one.",
  },
  {
    number: "06",
    title: "Made for local businesses",
    description:
      "We specialize in local service businesses. We understand your audience, your market, and what drives trust in your community.",
  },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="relative py-24 sm:py-32">
      <div className="section-divider" />
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 sm:pt-32 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            Why GoLive Local
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Not another web agency.
            <br />
            <span className="text-gradient">A redesign partner.</span>
          </h2>
        </div>

        {/* Differentiators */}
        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:mt-20 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((item, i) => (
            <div
              key={i}
              className="group relative bg-surface/80 p-8 transition-colors hover:bg-surface-light/80"
            >
              <span className="text-xs font-mono font-bold text-accent/40 group-hover:text-accent-light/60 transition-colors">
                {item.number}
              </span>
              <h3 className="mt-3 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
