import { PHONE_DISPLAY, PHONE_HREF } from "@/data/content";

export function MobileStickyBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-white/20 bg-[#0b1830] p-3 md:hidden">
      <div className="mx-auto flex max-w-xl gap-3">
        <a href={PHONE_HREF} className="flex-1 text-center bg-molten-amber text-[#1a1a1a] font-label-caps uppercase px-4 py-3 clipped-corner">
          Call Now
        </a>
        <a href="#quote" className="flex-1 text-center bg-ember-orange text-white font-label-caps uppercase px-4 py-3 clipped-corner">
          Get a Quote
        </a>
      </div>
      <p className="mt-2 text-center text-[10px] uppercase tracking-wider text-white/70">{PHONE_DISPLAY}</p>
    </div>
  );
}
