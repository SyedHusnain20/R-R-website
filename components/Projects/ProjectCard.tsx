import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import { getProjectIcon } from "@/lib/icons";
import { canOptimizeImage } from "@/lib/media";
import type { Project } from "@/lib/types";

/** One uniform card for every project. Colours come from the category. */
export default function ProjectCard({ project }: { project: Project }) {
  const style = CATEGORIES[project.category].style;
  const Icon = getProjectIcon(project.icon);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group flex flex-col border border-outline-variant bg-surface-container-low overflow-hidden transition-all duration-500 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${style.border} ${style.glow}`}
    >
      {/* Visual area: cover image, or the project icon on the circuit pattern */}
      <div className="aspect-video relative overflow-hidden bg-surface-container-lowest">
        {project.coverImage ? (
          <Image
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            alt={`${project.title}: ${project.tag} case study by R&R Digital Solutions`}
            src={project.coverImage}
            unoptimized={!canOptimizeImage(project.coverImage)}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="circuit-bg absolute inset-0 flex items-center justify-center transition-transform duration-700 group-hover:scale-105">
            <Icon className={style.icon} size={64} strokeWidth={1.25} aria-hidden="true" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background-custom to-transparent opacity-80" />
        {project.tag && (
          <div className="absolute bottom-5 left-5">
            <span className={`font-mono-custom text-xs px-3 py-1 rounded-sm border ${style.badge}`}>
              {project.tag}
            </span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-7 flex flex-col flex-grow">
        <h4
          className={`font-headline text-xl font-bold mb-3 uppercase tracking-tight transition-colors ${style.titleHover}`}
        >
          {project.title}
        </h4>
        <p className="text-on-surface-variant font-body text-sm leading-relaxed mb-5 flex-grow">
          {project.tagline}
        </p>

        {project.techs.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {project.techs.map((tech) => (
              <span
                key={tech}
                className="font-mono-custom text-[10px] text-primary px-2.5 py-1 border border-primary/20 bg-primary/5 rounded-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        <span
          className={`inline-flex items-center gap-2 font-semibold font-mono-custom text-xs uppercase tracking-widest mt-auto ${style.link}`}
        >
          View case study
          <ArrowUpRight
            size={14}
            className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </span>
      </div>
    </Link>
  );
}
