import Image from "next/image";
import { PROJECTS } from "@/data/content";
import { SectionHeading } from "@/components/sections/SectionHeading";

export function ProjectsSection() {
  return (
    <section className="py-xl bg-[#0f1d39]" id="projects">
      <div className="container mx-auto px-6 lg:px-10">
        <SectionHeading
          eyebrow="Project Gallery"
          title="Recent Work Across Key Sectors"
          description="A snapshot of fabricated and installed work delivered across commercial and industrial project environments."
          theme="dark"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS.map((project) => (
            <article key={project.alt} className="border border-outline-variant bg-white reveal overflow-hidden">
              <div className="relative h-64 w-full">
                <Image src={project.image} alt={project.alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-md">
                <p className="font-label-caps text-xs uppercase tracking-wider text-ember-orange mb-2">{project.category}</p>
                <p className="text-on-surface-variant">{project.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
