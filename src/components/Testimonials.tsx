const testimonials = [
  {
    quote:
      "I couldn't believe it was still my business. Same name, same colors — but it looked like a completely different level. Our phone started ringing more within the first week.",
    name: "Marcus T.",
    role: "Owner, Local Plumbing Co.",
    initials: "MT",
    color: "bg-indigo-500",
  },
  {
    quote:
      "We went from a site we were embarrassed to share to one we're proud to put on our business cards. The design is stunning and patients actually book online now.",
    name: "Dr. Sarah L.",
    role: "Downtown Dental Studio",
    initials: "SL",
    color: "bg-violet-500",
  },
  {
    quote:
      "GoLive Local understood our brand better than we did. They took what we had and made it look like we'd spent tens of thousands on a rebrand. The ROI has been incredible.",
    name: "James R.",
    role: "Elite Roofing Solutions",
    initials: "JR",
    color: "bg-purple-500",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="section-divider" />
      <div className="mx-auto max-w-7xl px-4 pt-24 sm:px-6 sm:pt-32 lg:px-8">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-accent-light">
            What Clients Say
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            They felt the difference
            <br />
            <span className="text-gradient">before the data proved it</span>
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="mt-16 grid gap-8 sm:mt-20 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="card-hover relative rounded-2xl border border-border bg-surface/50 p-8"
            >
              {/* Stars */}
              <div className="flex gap-1">
                {[...Array(5)].map((_, j) => (
                  <svg
                    key={j}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="text-warm"
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                ))}
              </div>

              {/* Quote */}
              <blockquote className="mt-5 text-sm leading-relaxed text-muted">
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 border-t border-border pt-6">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full ${t.color} text-xs font-bold text-white`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-sm font-semibold">{t.name}</p>
                  <p className="text-xs text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
