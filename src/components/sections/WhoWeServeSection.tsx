import Image from "next/image";
import { SectionHeading } from "@/components/sections/SectionHeading";

const segments = [
  {
    title: "Main Contractors",
    body: "Fast-turnaround steel packages, clear site coordination, and predictable installation timelines.",
  },
  {
    title: "Commercial Builders",
    body: "Staircases, handrails, structural supports, and architectural metalwork delivered to spec.",
  },
  {
    title: "Industrial Operators",
    body: "Repair, replacement, and custom fabrication built for durability and compliance-heavy environments.",
  },
];

export function WhoWeServeSection() {
  return (
    <section className="py-xl bg-[#0f1d39] text-white" id="who-we-serve">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="Who We Serve"
          title="Built For Real Project Teams"
          description="We support contractors, builders, and operators with fabrication solutions tailored to real site and delivery constraints."
          theme="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-4 space-y-4">
            {segments.map((segment) => (
              <article
                key={segment.title}
                className="reveal rounded-3xl border border-white/15 bg-gradient-to-br from-[#172949] to-[#14233f] p-7 shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
              >
                <h3 className="font-heading-md uppercase text-ember-orange mb-3">{segment.title}</h3>
                <p className="text-white/70 text-body-md leading-relaxed">{segment.body}</p>
              </article>
            ))}
          </div>

          <div className="lg:col-span-8 reveal h-full">
            <article className="relative min-h-[420px] lg:min-h-0 h-full overflow-hidden rounded-3xl border border-white/15">
              <Image
                src="/project-01.png"
                alt="Steel beam structures prepared for commercial installation"
                fill
                sizes="(max-width: 1024px) 100vw, 66vw"
                className="object-cover"
                priority={false}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050b1a]/88 via-[#08122a]/52 to-[#0b1a38]/20" aria-hidden="true" />

              <div className="absolute left-6 right-6 bottom-6 sm:left-10 sm:right-10 sm:bottom-10">
                <span className="inline-flex items-center gap-2 rounded-lg bg-ember-orange px-4 py-2 font-label-caps text-sm uppercase tracking-[0.12em] text-white">
                  <span aria-hidden="true">✦</span>
                  Specialist Solutions
                </span>
                <h3 className="mt-5 font-heading-lg text-white uppercase">Unrivalled Expertise</h3>
                <p className="mt-3 max-w-3xl text-white/90 text-body-lg">
                  We do not just supply metal. We provide critical infrastructure solutions that keep your project moving forward without delays.
                </p>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
