export default function FinalCTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="section-divider" />

      {/* Background glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-accent/[0.06] blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-24 sm:px-6 sm:pt-32 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <div className="overflow-hidden rounded-3xl border border-accent/20 bg-surface/80 glow-accent">
            <div className="px-8 py-16 text-center sm:px-16 sm:py-20">
              {/* Badge */}
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.08] px-4 py-1.5 text-sm text-accent-light">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-light animate-pulse" />
                Limited availability
              </div>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                Ready to see your business
                <br />
                <span className="text-gradient">look this good?</span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-lg text-muted">
                Get a free redesign preview for your business. No commitment, no
                pressure — just a glimpse of what your website could be.
              </p>

              {/* CTA buttons */}
              <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
                <a
                  href="mailto:hello@golivelocal.com"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-white transition-all hover:bg-accent-light hover:shadow-xl hover:shadow-accent/20 hover:scale-[1.02] active:scale-[0.98]"
                >
                  Get Your Free Preview
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full border border-border-light px-8 py-4 text-base font-medium text-muted transition-all hover:text-foreground hover:border-white/20 hover:bg-white/[0.03]"
                >
                  Learn More First
                </a>
              </div>

              <p className="mt-8 text-xs text-muted/60">
                No spam. No sales pressure. Just great design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
