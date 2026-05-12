import { SERVICES } from "@/data/content";

export function ServicesSection() {
  return (
    <section className="py-xl bg-surface" id="services">
      <div className="container mx-auto px-6 lg:px-10">
        <p className="font-label-caps text-ember-orange uppercase tracking-[0.2em] mb-sm">Core Services</p>
        <h2 className="font-heading-lg text-primary uppercase mb-xl">Built Around Commercial Project Needs</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SERVICES.map((service) => (
            <article key={service.title} className="service-card border border-outline-variant p-lg bg-white hover:bg-surface-container-low transition-colors reveal">
              <h3 className="font-heading-md uppercase text-primary mb-sm">{service.title}</h3>
              <p className="text-on-surface-variant mb-md">{service.description}</p>
              <a href={service.href} className="font-label-caps text-sm uppercase tracking-wider text-ember-orange hover:text-molten-amber transition-colors">
                Learn more
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
