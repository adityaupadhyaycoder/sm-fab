import { SERVICE_AREA } from "@/data/content";

export function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden flex items-center">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(4,10,22,0.86), rgba(8,16,35,0.7)), url('https://aashifweldingwork.com/wp-content/uploads/2026/02/Untitled-design-59.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />

      <div className="container mx-auto relative z-10 px-6 lg:px-10 pt-[130px] pb-16 w-full">
        <div className="grid lg:grid-cols-12 items-end gap-8 lg:gap-4 min-h-[78vh]">
          <div className="lg:col-span-7 max-w-[760px]">
            <p className="font-label-caps uppercase tracking-[0.2em] text-molten-amber mb-4 reveal">Commercial and Industrial Welding</p>
            <h1 className="font-heading-lg text-4xl md:text-6xl lg:text-7xl leading-[1.06] text-white reveal">
              Custom Metal Fabrication for Commercial and Industrial Projects
            </h1>
            <p className="mt-6 text-lg md:text-xl text-white/90 max-w-3xl reveal">
              {SERVICE_AREA}. Reliable turnaround, practical site coordination, and workmanship built for real project pressures.
            </p>
            <p className="mt-4 text-base md:text-lg text-molten-amber reveal">We respond to all enquiries within 4 business hours.</p>

            <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap gap-4 reveal w-full sm:w-auto">
              <a
                href="#quote"
                className="w-full sm:w-auto px-8 py-4 bg-ember-orange text-white font-label-caps uppercase clipped-corner hover:bg-molten-amber hover:text-[#1a1a1a] transition-colors text-center"
              >
                Request a Quote
              </a>
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-4 border border-white/45 text-white font-label-caps uppercase hover:border-molten-amber hover:text-molten-amber transition-colors text-center"
              >
                See Our Work
              </a>
            </div>
          </div>

          <div className="relative hidden lg:flex lg:col-span-5 justify-end items-end h-full reveal">
            <img
              src="https://aashifweldingwork.com/wp-content/uploads/2024/11/picture-2.png"
              alt="Fabrication specialist"
              className="w-[92%] max-w-[640px] object-contain drop-shadow-[0_25px_50px_rgba(0,0,0,0.45)]"
            />
          </div>
          <div className="lg:hidden mt-8 reveal">
            <img
              src="https://aashifweldingwork.com/wp-content/uploads/2024/11/picture-2.png"
              alt="Fabrication specialist"
              className="w-full max-w-[420px] mx-auto object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
