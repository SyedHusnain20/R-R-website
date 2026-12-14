import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Download } from "lucide-react";
import { CATEGORIES, type Category } from "@/lib/categories";
import { getProjectIcon } from "@/lib/icons";
import { canOptimizeImage, getDownloadUrl, getVideoEmbedUrl, isPdfUrl, safeUrl } from "@/lib/media";
import type { Project } from "@/lib/types";
import Gallery from "./Gallery";
import Markdown from "./Markdown";

/**
 * The full case-study page for one project. It only renders what it is given
 * (no data fetching), so the admin draft preview can reuse it. Every optional
 * section disappears when its data is empty.
 */
export default function ProjectDetail({
  project,
  previous,
  next,
}: {
  project: Project;
  previous: Project | null;
  next: Project | null;
}) {
  const category = CATEGORIES[project.category];
  const { style } = category;
  const Icon = getProjectIcon(project.icon);

  const coverImage = safeUrl(project.coverImage);
  const liveUrl = safeUrl(project.liveUrl);
  const repoUrl = safeUrl(project.repoUrl);
  const workflowImage = safeUrl(project.workflowImage);
  const presentationUrl = safeUrl(project.presentationUrl);
  const videoUrl = getVideoEmbedUrl(project.videoUrl);
  const galleryImages = project.galleryImages.map(safeUrl).filter((src): src is string => src !== null);

  const steps = project.workflowSteps.filter((s) => s.title?.trim() || s.description?.trim());
  const metrics = project.metrics.filter((m) => m.value?.trim());
  const caseStudy = [
    { label: "Problem", body: project.problem },
    { label: "Solution", body: project.solution },
    { label: "Results", body: project.results },
  ].filter((part): part is { label: string; body: string } => Boolean(part.body?.trim()));

  const meta = [
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
  ].filter((item) => item.value);

  return (
    <article className="max-w-[960px] mx-auto px-5 md:px-8 pt-28 md:pt-32 pb-24">
      {/* Hero */}
      <header>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono-custom text-xs text-on-surface-variant hover:text-on-surface transition-colors"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to all projects
        </Link>

        <div className="flex flex-wrap items-center gap-3 mt-8 mb-5">
          <span className={`font-mono-custom text-xs px-3 py-1 rounded-sm border ${style.badge}`}>
            {category.name}
          </span>
          {project.tag && (
            <span className="font-mono-custom text-xs text-on-surface-variant">{project.tag}</span>
          )}
        </div>

        <h1 className="font-headline text-3xl sm:text-4xl md:text-5xl font-bold uppercase tracking-tight break-words">
          {project.title}
        </h1>
        {project.tagline && (
          <p className="font-body text-base md:text-lg text-on-surface-variant leading-relaxed mt-5 max-w-[720px]">
            {project.tagline}
          </p>
        )}

        {meta.length > 0 && (
          <dl className="flex flex-wrap gap-x-10 gap-y-3 mt-6 font-mono-custom text-xs">
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-outline uppercase tracking-widest mb-1">{item.label}</dt>
                <dd className="text-on-surface">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        {(liveUrl || repoUrl) && (
          <div className="flex flex-wrap gap-3 mt-8">
            {liveUrl && (
              <a
                href={liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-sm font-mono-custom text-xs uppercase tracking-widest font-semibold hover:brightness-110 transition-all ${style.solid}`}
              >
                Live demo <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-outline-variant font-mono-custom text-xs uppercase tracking-widest font-semibold transition-colors ${style.border}`}
              >
                <Code2 size={14} aria-hidden="true" /> Repository
              </a>
            )}
          </div>
        )}

        <div
          className={`relative mt-10 overflow-hidden border border-outline-variant bg-surface-container-lowest rounded-sm ${
            coverImage ? "aspect-video" : "h-44 md:h-56"
          }`}
        >
          {coverImage ? (
            <Image
              src={coverImage}
              alt={`${project.title} cover image`}
              fill
              priority
              sizes="(max-width: 960px) 100vw, 896px"
              className="object-cover"
              unoptimized={!canOptimizeImage(coverImage)}
            />
          ) : (
            <div className="circuit-bg absolute inset-0 flex items-center justify-center">
              <Icon className={style.icon} size={72} strokeWidth={1.25} aria-hidden="true" />
            </div>
          )}
        </div>
      </header>

      {project.description.trim() && (
        <Section title="Overview" category={category}>
          <Markdown>{project.description}</Markdown>
        </Section>
      )}

      {(steps.length > 0 || workflowImage) && (
        <Section title="Complete workflow" category={category}>
          {steps.length > 0 && (
            <ol>
              {steps.map((step, i) => (
                <li key={i} className="relative flex gap-5 pb-8 last:pb-0">
                  {i < steps.length - 1 && (
                    <span className="absolute left-[18px] top-9 bottom-0 w-px bg-outline-variant" aria-hidden="true" />
                  )}
                  <span
                    className={`shrink-0 w-[37px] h-[37px] flex items-center justify-center rounded-sm border font-mono-custom text-xs ${style.badge}`}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div className="pt-1.5">
                    <h3 className="font-headline text-lg font-semibold text-on-surface">{step.title}</h3>
                    {step.description && (
                      <p className="font-body text-sm text-on-surface-variant leading-relaxed mt-1.5">
                        {step.description}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          )}
          {workflowImage && (
            <Image
              src={workflowImage}
              alt={`${project.title} workflow diagram`}
              width={1600}
              height={900}
              sizes="(max-width: 960px) 100vw, 896px"
              className="w-full h-auto mt-10 first:mt-0 border border-outline-variant rounded-sm"
              unoptimized={!canOptimizeImage(workflowImage)}
            />
          )}
        </Section>
      )}

      {(caseStudy.length > 0 || metrics.length > 0) && (
        <Section title="Case study" category={category}>
          <div className="flex flex-col gap-8">
            {caseStudy.map((part) => (
              <div key={part.label}>
                <h3 className={`font-mono-custom text-xs uppercase tracking-widest font-semibold mb-3 ${style.link}`}>
                  {part.label}
                </h3>
                <Markdown>{part.body}</Markdown>
              </div>
            ))}
          </div>
          {metrics.length > 0 && (
            <ul className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-10 first:mt-0">
              {metrics.map((metric, i) => (
                <li key={i} className={`border rounded-sm p-5 ${style.badge}`}>
                  <p className="font-headline text-3xl md:text-4xl font-bold break-words">{metric.value}</p>
                  <p className="font-body text-xs text-on-surface-variant mt-2">{metric.label}</p>
                </li>
              ))}
            </ul>
          )}
        </Section>
      )}

      {videoUrl && (
        <Section title="Video" category={category}>
          <div className="aspect-video border border-outline-variant bg-surface-container-lowest rounded-sm overflow-hidden">
            <iframe
              src={videoUrl}
              title={`${project.title} video`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </Section>
      )}

      {galleryImages.length > 0 && (
        <Section title="Gallery" category={category}>
          <Gallery images={galleryImages} title={project.title} />
        </Section>
      )}

      {presentationUrl && (
        <Section title="Presentation" category={category}>
          {isPdfUrl(presentationUrl) && (
            // Hidden on small screens: mobile browsers can't preview PDFs inline.
            <iframe
              src={presentationUrl}
              title={`${project.title} presentation`}
              loading="lazy"
              className="hidden md:block w-full h-[600px] mb-5 border border-outline-variant bg-surface-container-lowest rounded-sm"
            />
          )}
          <a
            href={getDownloadUrl(presentationUrl)}
            download
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-outline-variant font-mono-custom text-xs uppercase tracking-widest font-semibold transition-colors ${style.border}`}
          >
            <Download size={14} aria-hidden="true" /> Download presentation
          </a>
        </Section>
      )}

      {project.techs.length > 0 && (
        <Section title="Tech stack" category={category}>
          <ul className="flex flex-wrap gap-3">
            {project.techs.map((tech) => (
              <li key={tech} className={`font-mono-custom text-xs px-3 py-1.5 rounded-sm border ${style.badge}`}>
                {tech}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {/* Previous / next and call to action */}
      <footer className="mt-20 pt-10 border-t border-outline-variant/40">
        {(previous || next) && (
          <nav aria-label="More projects" className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {previous && <AdjacentLink project={previous} direction="previous" />}
            {next && <AdjacentLink project={next} direction="next" />}
          </nav>
        )}
        <div className="mt-10 text-center">
          <Link
            href="/#contact"
            className={`inline-flex items-center gap-2 px-7 py-4 rounded-sm font-mono-custom text-xs uppercase tracking-widest font-semibold hover:brightness-110 transition-all ${style.solid}`}
          >
            Start a similar project <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </footer>
    </article>
  );
}

function Section({ title, category, children }: { title: string; category: Category; children: React.ReactNode }) {
  return (
    <section className="mt-16 md:mt-20">
      <h2
        className={`font-headline text-2xl md:text-3xl font-bold uppercase tracking-tight border-l-4 pl-5 mb-8 ${category.style.bar}`}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}

function AdjacentLink({ project, direction }: { project: Project; direction: "previous" | "next" }) {
  const { style } = CATEGORIES[project.category];
  const isNext = direction === "next";

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block p-5 border border-outline-variant bg-surface-container-low rounded-sm transition-all ${style.border} ${style.glow} ${
        isNext ? "sm:col-start-2 sm:text-right" : ""
      }`}
    >
      <span className="font-mono-custom text-[10px] uppercase tracking-widest text-outline">
        {isNext ? "Next project" : "Previous project"}
      </span>
      <span className={`block font-headline font-bold uppercase tracking-tight mt-2 transition-colors ${style.titleHover}`}>
        {project.title}
      </span>
    </Link>
  );
}
