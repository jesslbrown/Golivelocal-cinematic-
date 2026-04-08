const beforeAfter = [
  {
    business: "Local Plumbing Co.",
    industry: "Home Services",
    before: [
      "Outdated design from 2015",
      "No clear call-to-action",
      "Slow load times",
      "Not mobile-friendly",
    ],
    after: [
      "Cinematic, modern layout",
      "Phone number front and center",
      "Sub-2-second load time",
      "Mobile-first responsive design",
    ],
    result: "3x more phone calls in the first month",
  },
  {
    business: "Downtown Dental Studio",
    industry: "Healthcare",
    before: [
      "Generic template look",
      "Buried booking button",
      "No social proof",
      "Weak brand presence",
    ],
    after: [
      "Premium, trust-building design",
      "Sticky booking CTA",
      "Testimonials throughout",
      "Brand-forward experience",
    ],
    result: "2x online appointment bookings",
  },
  {
    business: "Elite Roofing Solutions",
    industry: "Contractors",
    before: [
      "Cluttered homepage",
      "No service clarity",
      "Zero trust signals",
      "Desktop-only layout",
    ],
    after: [
      "Clean section hierarchy",
      "Service cards with clear CTAs",
      "Reviews, badges, and proof",
      "Beautiful on every device",
    ],
    result: "150% increase in quote requests",
  },
];

export default function Results() {
  return (
    <section id="results" className="relative py-24 sm:py-32">
      <div className="section-divider" />
      <div className="absolute inset-0 gradient-section" />
      <div className="relative mx-auto max-w-7xl px-4 pt-24 sm:px-6 sm:pt-32 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            Real Results
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Before &amp; after
            <br />
            <span className="text-gradient">that speaks for itself</span>
          </h2>
          <p className="mt-4 text-lg text-muted">
            See what happens when local businesses upgrade to GoLive Local.
          </p>
        </div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 sm:mt-20 lg:grid-cols-3">
          {beforeAfter.map((item, i) => (
            <div
              key={i}
              className="card-hover group overflow-hidden rounded-2xl border border-border bg-surface/50"
            >
              {/* Header */}
              <div className="border-b border-border px-8 py-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-accent-light">
                  {item.industry}
                </p>
                <h3 className="mt-1 text-lg font-bold">{item.business}</h3>
              </div>

              <div className="p-8">
                {/* Before */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-red-400/80">
                    Before
                  </p>
                  <ul className="mt-3 space-y-2">
                    {item.before.map((point, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="mt-0.5 shrink-0 text-red-400/60"
                        >
                          <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Divider */}
                <div className="my-6 h-px bg-border" />

                {/* After */}
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400/80">
                    After GoLive Local
                  </p>
                  <ul className="mt-3 space-y-2">
                    {item.after.map((point, j) => (
                      <li
                        key={j}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          className="mt-0.5 shrink-0 text-emerald-400"
                        >
                          <path d="M20 6L9 17l-5-5" />
                        </svg>
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Result callout */}
                <div className="mt-6 rounded-xl bg-accent/[0.08] border border-accent/10 px-5 py-4">
                  <p className="text-sm font-semibold text-accent-light">
                    {item.result}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
