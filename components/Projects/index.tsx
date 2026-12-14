import { CheckCircle2 } from "lucide-react";
import { getProjectsByCategory } from "@/lib/projects";
import AnimatedGrid from "./AnimatedGrid";
import ProjectCard from "./ProjectCard";

const highlights = [
  { title: "99.9% Uptime", desc: "Architecture designed for resilience." },
  { title: "Zero Tech Debt", desc: "Clean code principles as standard." },
  { title: "Rapid Prototyping", desc: "MVP delivery in weeks, not months." },
  { title: "Global Standard", desc: "ISO-certified security frameworks." },
];

/**
 * Server component: fetches published projects and renders one labelled
 * group per category. Empty categories are hidden automatically.
 */
export default async function Projects() {
  const groups = (await getProjectsByCategory()).filter((g) => g.projects.length > 0);

  return (
    <section id="projects" className="py-24 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-[64px]">
      <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl mb-16 uppercase border-l-4 border-secondary pl-6 font-bold tracking-tight">
        Technical Case Studies
      </h2>

      {groups.length === 0 ? (
        <p className="text-on-surface-variant font-body text-sm mb-24">
          New case studies are on the way. Check back soon.
        </p>
      ) : (
        <div className="flex flex-col gap-20 mb-24">
          {groups.map(({ category, projects }) => (
            <div key={category.key}>
              <div className={`border-l-2 pl-5 mb-8 ${category.style.bar}`}>
                <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight">
                  {category.name}
                </h3>
                <p className="text-on-surface-variant font-body text-sm leading-relaxed mt-2 max-w-[640px]">
                  {category.description}
                </p>
              </div>

              <AnimatedGrid className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </AnimatedGrid>
            </div>
          ))}
        </div>
      )}

      {/* Why R&R Section Banner */}
      <div className="py-16 px-8 border border-outline-variant/30 rounded-md bg-surface-container-low/40 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {highlights.map((item) => (
          <div key={item.title} className="flex items-start gap-4">
            <CheckCircle2 className="text-secondary w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <h5 className="font-headline text-lg uppercase font-semibold text-on-surface mb-1">
                {item.title}
              </h5>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                {item.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
