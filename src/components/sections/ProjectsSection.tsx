import Image from "next/image";
import { PROJECTS } from "@/data/content";

export function ProjectsSection() {
  return (
    <section className="py-xl bg-[#0f1d39]" id="projects">
      <div className="container mx-auto px-6 lg:px-10">
        <div className="flex items-end justify-between gap-4 mb-lg">
          <div>
            <p className="font-label-caps text-ember-orange uppercase tracking-[0.2em] mb-sm">Project Gallery</p>
            <h2 className="font-heading-lg text-white uppercase">Recent Work Across Key Sectors</h2>
          </div>
        </div>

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
