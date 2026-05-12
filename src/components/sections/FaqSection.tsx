const FAQ_ITEMS = [
  {
    question: "What types of projects do you usually take on?",
    answer:
      "We mainly support commercial and industrial teams with structural steel, bespoke metalwork, on-site welding, and repair work where timing and quality are critical.",
  },
  {
    question: "How quickly can you respond to urgent welding issues?",
    answer:
      "For urgent enquiries, we prioritise rapid assessment and can often mobilise quickly depending on site access, safety requirements, and current workload.",
  },
  {
    question: "Do you work from drawings and existing specifications?",
    answer:
      "Yes. We can work from issued drawings and project specifications, and we also provide practical fabrication input when teams need buildable, site-ready solutions.",
  },
  {
    question: "Which locations do you cover?",
    answer:
      "We serve Manchester, Cheshire, and surrounding North West areas. If your site is nearby, we can confirm availability and logistics during first contact.",
  },
  {
    question: "How do we request a quote?",
    answer:
      "Use the quote form or call directly with your project scope, location, and timeline. We will review requirements and respond with clear next steps.",
  },
];

export function FaqSection() {
  return (
    <section className="py-xl bg-surface" id="faq">
      <div className="container mx-auto px-6 lg:px-10">
        <p className="font-label-caps text-ember-orange tracking-[0.18em] uppercase mb-sm">FAQ</p>
        <h2 className="font-heading-lg text-primary uppercase mb-md">Answers For Project Teams</h2>
        <p className="text-on-surface-variant max-w-3xl mb-lg">
          Quick answers to the most common questions before starting fabrication, welding, or repair work.
        </p>

        <div className="space-y-3">
          {FAQ_ITEMS.map((item) => (
            <details
              key={item.question}
              className="group border border-outline-variant bg-surface open:bg-surface-container-low transition-colors"
            >
              <summary className="list-none cursor-pointer px-5 py-4 flex items-center justify-between gap-4">
                <span className="font-heading-md text-primary uppercase">{item.question}</span>
                <span className="text-2xl leading-none text-ember-orange transition-transform group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <div className="px-5 pb-5 text-on-surface-variant">
                <p>{item.answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
