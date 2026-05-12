import Image from "next/image";

export function WhyUsSection() {
  return (
    <section className="py-xl container mx-auto px-6 lg:px-lg" id="why-us">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-xl items-center">
        <div className="relative reveal h-[600px]">
          <Image
            alt="Welding precision at work"
            className="object-cover grayscale"
            src="https://images.unsplash.com/photo-1601093453739-8f7ef6878f36?auto=format&fit=crop&w=1200&q=80"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
        <div className="reveal">
          <span className="font-label-caps text-ember-orange tracking-widest uppercase block mb-sm">The Advantage</span>
          <h2 className="font-heading-lg text-primary uppercase mb-xl">Why Teams Choose S Moat</h2>
          <ul className="space-y-md text-on-surface-variant">
            <li className="p-md border-b border-outline-variant">Commercial and industrial project focus</li>
            <li className="p-md border-b border-outline-variant">Clear communication and realistic lead times</li>
            <li className="p-md border-b border-outline-variant">On-site welding support for urgent issues</li>
            <li className="p-md border-b border-outline-variant">Family-run accountability from first call to completion</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
