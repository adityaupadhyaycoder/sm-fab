import Image from "next/image";

type AdvantageItem = {
  text: string;
  icon: "gear" | "chat" | "tools" | "handshake";
};

const ADVANTAGE_ITEMS: AdvantageItem[] = [
  { icon: "gear", text: "Commercial and industrial project focus" },
  { icon: "chat", text: "Clear communication and realistic lead times" },
  { icon: "tools", text: "On-site welding support for urgent issues" },
  { icon: "handshake", text: "Accountability from first call to completion" },
];

function AdvantageIcon({ icon }: { icon: AdvantageItem["icon"] }) {
  if (icon === "gear") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 stroke-current fill-none stroke-[1.8]">
        <path d="M10.2 2.8h3.6l.5 2.1c.6.2 1.2.5 1.7.9l2-.8 2.5 2.5-.8 2c.4.5.7 1.1.9 1.7l2.1.5v3.6l-2.1.5c-.2.6-.5 1.2-.9 1.7l.8 2-2.5 2.5-2-.8c-.5.4-1.1.7-1.7.9l-.5 2.1h-3.6l-.5-2.1c-.6-.2-1.2-.5-1.7-.9l-2 .8-2.5-2.5.8-2c-.4-.5-.7-1.1-.9-1.7l-2.1-.5v-3.6l2.1-.5c.2-.6.5-1.2.9-1.7l-.8-2L6.5 5l2 .8c.5-.4 1.1-.7 1.7-.9Z" />
        <circle cx="12" cy="12" r="3.1" />
      </svg>
    );
  }

  if (icon === "chat") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 stroke-current fill-none stroke-[1.8]">
        <path d="M4 5.5h16v10H9l-5 4v-14Z" />
        <path d="M8 9h8M8 12h6" />
      </svg>
    );
  }

  if (icon === "tools") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 stroke-current fill-none stroke-[1.8]">
        <path d="M4 20 13.5 10.5M11 8l2.2-2.2a3 3 0 0 1 4.2 0l.8.8a3 3 0 0 1 0 4.2L16 13" />
        <path d="m6.8 5.2 12 12M4.5 8.5l3-3M16.5 20.5l3-3" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8 stroke-current fill-none stroke-[1.8]">
      <path d="M7 4h10v5h3v11H4V9h3V4Z" />
      <path d="M9 9h6M8.5 14l2.5 2.5L15.5 12" />
    </svg>
  );
}

export function WhyUsSection() {
  return (
    <section className="py-xl bg-[#0f1d39]" id="why-us">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="overflow-hidden rounded-2xl border border-ember-orange/60 bg-gradient-to-br from-[#0d1b38] to-[#16346a] shadow-[0_20px_60px_rgba(3,8,20,0.35)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
            <div className="reveal lg:col-span-6 px-7 py-9 sm:px-10 sm:py-10 lg:px-12 lg:py-12 flex flex-col">
              <p className="font-label-caps text-molten-amber tracking-[0.18em] uppercase mb-sm">The Advantage</p>
              <h2 className="font-heading-lg uppercase text-white mb-md">Why Teams Choose S Moat</h2>
              <p className="text-white/85 text-body-lg max-w-2xl mb-lg">
                Built for real project teams who need dependable communication, practical site support, and quality fabrication delivered on schedule.
              </p>

              <ul className="space-y-5">
                {ADVANTAGE_ITEMS.map((item) => (
                  <li key={item.text} className="flex items-start gap-4">
                    <span className="mt-0.5 text-ember-orange">
                      <AdvantageIcon icon={item.icon} />
                    </span>
                    <span className="text-white/95 text-xl leading-snug">{item.text}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#quote"
                className="mt-9 inline-flex w-full justify-center rounded-full bg-ember-orange px-9 py-4 font-label-caps text-white uppercase tracking-wide transition-colors hover:bg-molten-amber hover:text-[#1a1a1a]"
              >
                Get a Quote
              </a>
            </div>

            <div className="relative reveal lg:col-span-6 min-h-[300px] sm:min-h-[360px] lg:min-h-[520px] border-t border-ember-orange/60 lg:border-t-0 lg:border-l">
              <Image
                alt="Welder working on a steel fabrication project"
                className="object-cover"
                src="/project-02.png"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
