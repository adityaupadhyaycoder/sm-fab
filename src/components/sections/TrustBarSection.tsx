import { TRUST_METRICS } from "@/data/content";

export function TrustBarSection() {
  return (
    <section className="bg-warm-concrete py-8 border-y border-outline-variant">
      <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 px-6 lg:px-10">
        {TRUST_METRICS.map((metric) => (
          <div key={metric.label} className="text-center reveal">
            <p className="font-heading-md text-primary text-2xl md:text-3xl">{metric.value}</p>
            <p className="font-label-caps uppercase tracking-wider text-on-surface-variant text-xs md:text-sm">{metric.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
