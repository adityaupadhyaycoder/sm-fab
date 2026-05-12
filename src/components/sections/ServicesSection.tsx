import Image from "next/image";
import { SERVICES } from "@/data/content";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function ServicesSection() {
  return (
    <section className="py-xl bg-surface" id="services">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="Core Services"
          title="Built Around Commercial Project Needs"
          description="Practical fabrication, welding, repair, and custom support designed for live commercial and industrial project environments."
          className="mb-xl"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.title}
              className="group reveal overflow-hidden rounded-2xl border border-outline-variant bg-white shadow-[0_10px_28px_rgba(8,17,36,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(8,17,36,0.12)]"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-heading-md text-primary mb-3">{service.title}</h3>
                <p className="text-on-surface-variant text-body-md leading-[1.55] mb-6">{service.description}</p>
                <a
                  href={service.href}
                  className="inline-flex items-center gap-2 font-label-caps text-sm uppercase tracking-[0.18em] text-[#2f7aa8] hover:text-ember-orange transition-colors"
                >
                  Request Service
                  <span aria-hidden="true" className="text-xl leading-none">→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
