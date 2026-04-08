const footerLinks = [
  {
    title: "Services",
    links: [
      { label: "Website Redesign", href: "#services" },
      { label: "Mobile Optimization", href: "#services" },
      { label: "Local SEO", href: "#services" },
      { label: "Conversion Optimization", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "Why Us", href: "#why-us" },
      { label: "Process", href: "#process" },
      { label: "Results", href: "#results" },
      { label: "Testimonials", href: "#testimonials" },
    ],
  },
  {
    title: "Contact",
    links: [
      { label: "hello@golivelocal.com", href: "mailto:hello@golivelocal.com" },
      { label: "Get a Free Preview", href: "#contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface/30">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-4">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <a href="#" className="flex items-center gap-2 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent/10 border border-accent/20">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-accent-light"
                >
                  <path
                    d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"
                    fill="currentColor"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold tracking-tight">
                GoLive<span className="text-accent-light"> Local</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              Premium cinematic websites for local service businesses. Your
              brand, elevated. Your results, transformed.
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((group, i) => (
            <div key={i}>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-foreground/60">
                {group.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {group.links.map((link, j) => (
                  <li key={j}>
                    <a
                      href={link.href}
                      className="text-sm text-muted hover:text-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 flex flex-col items-center gap-4 border-t border-border pt-8 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} GoLive Local. All rights
            reserved.
          </p>
          <p className="text-xs text-muted/40">
            Cinematic websites that convert.
          </p>
        </div>
      </div>
    </footer>
  );
}
