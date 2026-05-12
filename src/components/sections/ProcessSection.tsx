import { PROCESS_STEPS } from "@/data/content";

export function ProcessSection() {
  return (
    <section className="py-xl bg-surface" id="process">
      <div className="container mx-auto px-6 lg:px-10">
        <p className="font-label-caps text-ember-orange uppercase tracking-[0.2em] mb-sm">How We Work</p>
        <h2 className="font-heading-lg text-primary uppercase mb-xl">Clear Process from First Call to Handover</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {PROCESS_STEPS.map((step) => (
            <article key={step.title} className="border border-outline-variant bg-white p-lg reveal">
              <h3 className="font-heading-md uppercase text-primary mb-sm">{step.title}</h3>
              <p className="text-on-surface-variant">{step.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
