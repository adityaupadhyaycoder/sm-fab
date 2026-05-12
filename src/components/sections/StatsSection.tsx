import { TRUST_METRICS } from "@/data/content";

export function StatsSection() {
  return (
    <section className="py-xl bg-light-steel relative overflow-hidden">
      <div className="container mx-auto px-6 lg:px-lg relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-md">
          {TRUST_METRICS.map((stat) => (
            <div key={stat.label} className="bg-surface p-xl border border-outline-variant reveal">
              <div className="font-display-xl text-heading-lg text-primary mb-xs">{stat.value}</div>
              <p className="font-label-caps uppercase tracking-widest text-on-surface-variant">{stat.label}</p>
              <div className="w-full h-1 bg-surface-container-high mt-md" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
