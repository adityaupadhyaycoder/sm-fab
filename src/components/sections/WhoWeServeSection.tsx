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
      <div className="container mx-auto px-6 lg:px-lg">
        <p className="font-label-caps text-molten-amber tracking-[0.18em] uppercase mb-sm">Who We Serve</p>
        <h2 className="font-heading-lg uppercase mb-lg">Built For Real Project Teams</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-md">
          {segments.map((segment) => (
            <article key={segment.title} className="border border-white/20 bg-white/5 p-lg reveal">
              <h3 className="font-heading-md uppercase text-molten-amber mb-sm">{segment.title}</h3>
              <p className="text-white/85">{segment.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
