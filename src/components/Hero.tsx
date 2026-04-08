export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background effects */}
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-accent/[0.03] blur-3xl" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.015]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8 lg:py-40">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <div className="animate-fade-in-up mb-8 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.08] px-4 py-1.5 text-sm text-accent-light">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-light animate-pulse" />
            Premium websites for local businesses
          </div>

          {/* Headline */}
          <h1 className="animate-fade-in-up animate-delay-100 text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            Your business deserves
            <br />
            <span className="text-gradient">a website that sells</span>
          </h1>

          {/* Subheadline */}
          <p className="animate-fade-in-up animate-delay-200 mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl sm:mt-8">
            We build cinematic, high-converting websites for local service
            businesses. Your brand stays. Your results transform.
          </p>

          {/* CTAs */}
          <div className="animate-fade-in-up animate-delay-300 mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center sm:mt-12">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-base font-semibold text-white transition-all hover:bg-accent-light hover:shadow-xl hover:shadow-accent/20 hover:scale-[1.02] active:scale-[0.98]"
            >
              See What We Can Do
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
              href="#process"
              className="inline-flex items-center gap-2 rounded-full border border-border-light px-8 py-4 text-base font-medium text-muted transition-all hover:text-foreground hover:border-white/20 hover:bg-white/[0.03]"
            >
              How It Works
            </a>
          </div>

          {/* Social proof teaser */}
          <div className="animate-fade-in-up animate-delay-500 mt-16 flex flex-col items-center gap-3 sm:mt-20">
            <div className="flex -space-x-2">
              {[
                "bg-indigo-500",
                "bg-violet-500",
                "bg-purple-500",
                "bg-fuchsia-500",
                "bg-pink-500",
              ].map((color, i) => (
                <div
                  key={i}
                  className={`h-8 w-8 rounded-full ${color} border-2 border-background flex items-center justify-center text-[10px] font-bold text-white`}
                >
                  {String.fromCharCode(65 + i)}
                </div>
              ))}
            </div>
            <p className="text-sm text-muted">
              Trusted by local businesses ready to level up
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
