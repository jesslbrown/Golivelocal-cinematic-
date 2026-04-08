const stats = [
  { value: "5-Star", label: "Design Quality" },
  { value: "2x-3x", label: "More Leads" },
  { value: "100%", label: "Brand Preserved" },
  { value: "<3s", label: "Load Times" },
];

export default function TrustStrip() {
  return (
    <section className="relative border-y border-border bg-surface/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold text-accent-light sm:text-3xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
