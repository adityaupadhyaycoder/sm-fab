import { PHONE_DISPLAY, PHONE_HREF } from "@/data/content";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function CtaSection() {
  return (
    <section className="py-xl bg-[#1A1A1A] relative overflow-hidden diamond-pattern">
      <div className="container mx-auto px-6 lg:px-10 relative z-10 text-center">
        <SectionHeading
          eyebrow="Next Step"
          title="Ready to Discuss Your Project?"
          description="Need urgent support or bespoke custom metalwork? Call now or request a quote, and we will guide you on the best next step within 4 business hours."
          theme="dark"
          className="reveal text-center [&>p:last-child]:mx-auto"
        />
        <div className="flex flex-col sm:flex-row justify-center gap-md reveal">
          <a href="#quote" className="px-xl py-md bg-ember-orange text-white font-label-caps uppercase clipped-corner text-lg hover:bg-molten-amber transition-all">
            Request a Quote
          </a>
          <a href={PHONE_HREF} className="px-xl py-md border border-outline text-white font-label-caps uppercase text-lg hover:border-ember-orange transition-all">
            Call {PHONE_DISPLAY}
          </a>
        </div>
      </div>
    </section>
  );
}
