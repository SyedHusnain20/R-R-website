import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Code2, Download } from "lucide-react";
import { Reveal } from "@/components/Motion/Reveal";
import { CATEGORIES } from "@/lib/categories";
import { getProjectIcon } from "@/lib/icons";
import { canOptimizeImage, getDownloadUrl, getVideoEmbedUrl, isPdfUrl, safeUrl } from "@/lib/media";
import type { Project } from "@/lib/types";
import Gallery from "./Gallery";
import Markdown from "./Markdown";

/**
 * Full case-study page redesigned in the option-1-globe obsidian/teal/amber
 * editorial language. Renders only what it is given (used by both the live page
 * and the admin draft preview). Every optional section hides when empty.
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
  const Icon = getProjectIcon(project.icon);

  const rawCover = safeUrl(project.coverImage);
  const coverImage =
    project.slug === "shariahease" && (!rawCover || rawCover.includes("lh3.googleusercontent.com"))
      ? "/projects/shariahease-desktop.png"
      : rawCover;
  const liveUrl = safeUrl(project.liveUrl);
  const repoUrl = safeUrl(project.repoUrl);
  const workflowImage = safeUrl(project.workflowImage);
  const presentationUrl = safeUrl(project.presentationUrl);
  const videoUrl = getVideoEmbedUrl(project.videoUrl);
  const galleryImages = project.galleryImages
    .map(safeUrl)
    .filter((src): src is string => src !== null);

  const steps = project.workflowSteps.filter((s) => s.title?.trim() || s.description?.trim());
  const metrics = project.metrics.filter((m) => m.value?.trim());
  const caseStudy = [
    { label: "Problem", body: project.problem },
    { label: "Solution", body: project.solution },
    { label: "Results", body: project.results },
  ].filter((part): part is { label: string; body: string } => Boolean(part.body?.trim()));

  const meta = [
    { label: "Track", value: category.name },
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
    { label: "Focus", value: project.tag || null },
  ].filter((item) => item.value);

  return (
    <article className="bg-[#070b0c] text-[#e9efee]">
      {/* Hero Band */}
      <header className="rr-gutter pt-[clamp(44px,6vw,88px)] pb-[clamp(40px,5vw,72px)] border-b border-[#223031]/80 bg-[radial-gradient(80%_100%_at_12%_0%,rgba(23,90,88,0.28),transparent_65%),#070b0c]">
        <div className="max-w-[1160px] mx-auto">
          <Link
            href="/#work"
            className="rr-link inline-flex items-center gap-2 text-[15px] font-medium min-h-[40px]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to selected work
          </Link>

          <h1 className="font-headline font-semibold text-[clamp(34px,5vw,72px)] leading-[1.03] tracking-[-0.04em] text-[#e9efee] mt-8 break-words text-balance">
            {project.title}
          </h1>

          {project.tagline && (
            <p className="text-[clamp(17px,1.4vw,21px)] text-[#c6d1cf] leading-[1.6] mt-6 max-w-[42em]">
              {project.tagline}
            </p>
          )}

          {meta.length > 0 && (
            <dl className="flex flex-wrap gap-x-10 gap-y-4 mt-8 pt-6 border-t border-[#223031]">
              {meta.map((item) => (
                <div key={item.label}>
                  <dt className="font-mono-custom text-[12px] text-[#a5b3b1] mb-1">
                    {item.label}
                  </dt>
                  <dd className="text-[16px] font-medium text-[#e9efee]">
                    {item.value}
                  </dd>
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
                  className="rr-btn"
                >
                  Open live product
                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              )}
              {repoUrl && (
                <a
                  href={repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rr-btn rr-btn-o"
                >
                  <Code2 size={17} aria-hidden="true" />
                  Source code
                </a>
              )}
            </div>
          )}

          {/* Hero Stage */}
          <div
            className={`relative mt-12 rounded-[8px] overflow-hidden border border-[#223031] bg-[radial-gradient(90%_120%_at_12%_0%,#175a58,transparent_62%),#0a1819] ${
              coverImage ? "aspect-[16/9]" : "h-52 md:h-64 flex items-center justify-center"
            }`}
          >
            {coverImage ? (
              <Image
                src={coverImage}
                alt={`${project.title} cover image`}
                fill
                priority
                sizes="(max-width: 1160px) 100vw, 1160px"
                className="object-cover"
                unoptimized={!canOptimizeImage(coverImage)}
              />
            ) : (
              <div className="flex flex-col items-center gap-4 text-[#69d8d0]">
                <Icon size={64} strokeWidth={1.25} aria-hidden="true" />
                {project.tag && (
                  <span className="font-mono-custom text-[13px] text-[#a5b3b1]">
                    {project.tag}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Body Sections */}
      <div className="rr-gutter py-[clamp(48px,6vw,96px)]">
        <div className="max-w-[960px] mx-auto flex flex-col gap-[clamp(48px,6vw,84px)]">
          {metrics.length > 0 && (
            <section aria-label="Key outcomes">
              <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {metrics.map((metric, i) => (
                  <li
                    key={i}
                    className="rounded-[8px] border border-[#223031] bg-[#0d1415] p-6"
                  >
                    <p className="font-headline font-semibold text-[clamp(32px,3.6vw,48px)] leading-none text-[#fbba6b] tracking-[-0.03em] break-words">
                      {metric.value}
                    </p>
                    <p className="text-[15px] text-[#a5b3b1] mt-3 leading-[1.5]">
                      {metric.label}
                    </p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {project.description.trim() && (
            <CaseSection title="Overview">
              <Markdown>{project.description}</Markdown>
            </CaseSection>
          )}

          {(steps.length > 0 || workflowImage) && (
            <CaseSection title="How it works">
              {steps.length > 0 && (
                <ol className="grid relative">
                  {steps.map((step, i) => (
                    <li
                      key={i}
                      className="relative grid grid-cols-1 sm:grid-cols-[minmax(8em,auto)_1fr] gap-2 sm:gap-8 items-start py-5 pl-9 border-b border-[#223031]/70 last:border-b-0"
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute left-[2px] top-[27px] w-[12px] h-[12px] rounded-full z-10 ${
                          i === steps.length - 1 ? "bg-[#fbba6b]" : "bg-[#69d8d0]"
                        }`}
                      />
                      {i < steps.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-[7.5px] top-[33px] bottom-[-21px] w-px bg-[#3a5957]"
                        />
                      )}
                      <h3 className="font-headline font-semibold text-[20px] leading-[1.3] text-[#e9efee]">
                        {step.title}
                      </h3>
                      {step.description && (
                        <p className="text-[16px] text-[#a5b3b1] leading-[1.6]">
                          {step.description}
                        </p>
                      )}
                    </li>
                  ))}
                </ol>
              )}
              {workflowImage && (
                <div className="mt-8 first:mt-0 rounded-[8px] overflow-hidden border border-[#223031] bg-[#0d1415]">
                  <Image
                    src={workflowImage}
                    alt={`${project.title} workflow diagram`}
                    width={1600}
                    height={900}
                    sizes="(max-width: 960px) 100vw, 960px"
                    className="w-full h-auto"
                    unoptimized={!canOptimizeImage(workflowImage)}
                  />
                </div>
              )}
            </CaseSection>
          )}

          {caseStudy.length > 0 && (
            <CaseSection title="Case study">
              <div className="flex flex-col gap-10">
                {caseStudy.map((part) => (
                  <div
                    key={part.label}
                    className="rounded-[8px] border border-[#223031] bg-[#0d1415] p-6 sm:p-8"
                  >
                    <h3 className="font-mono-custom text-[13px] text-[#69d8d0] mb-3 font-medium">
                      {part.label}
                    </h3>
                    <Markdown>{part.body}</Markdown>
                  </div>
                ))}
              </div>
            </CaseSection>
          )}

          {videoUrl && (
            <CaseSection title="Demo video">
              <div className="aspect-video rounded-[8px] overflow-hidden border border-[#223031] bg-[#050809]">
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
            </CaseSection>
          )}

          {galleryImages.length > 0 && (
            <CaseSection title="Gallery">
              <Gallery images={galleryImages} title={project.title} />
            </CaseSection>
          )}

          {presentationUrl && (
            <CaseSection title="Presentation">
              {isPdfUrl(presentationUrl) && (
                <iframe
                  src={presentationUrl}
                  title={`${project.title} presentation`}
                  loading="lazy"
                  className="hidden md:block w-full h-[600px] mb-5 border border-[#223031] bg-[#050809] rounded-[8px]"
                />
              )}
              <a
                href={getDownloadUrl(presentationUrl)}
                download
                target="_blank"
                rel="noopener noreferrer"
                className="rr-btn rr-btn-o"
              >
                <Download size={16} aria-hidden="true" />
                Download presentation
              </a>
            </CaseSection>
          )}

          {project.techs.length > 0 && (
            <CaseSection title="Built with">
              <ul className="flex flex-wrap gap-2.5">
                {project.techs.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono-custom text-[13px] text-[#69d8d0] px-3.5 py-1.5 rounded-[4px] border border-[#223031] bg-[#0d1415]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </CaseSection>
          )}
        </div>
      </div>

      {/* Next / Previous & CTA */}
      <footer className="rr-gutter py-[clamp(48px,6vw,88px)] border-t border-[#223031] bg-[#0d1415]">
        <div className="max-w-[960px] mx-auto">
          {(previous || next) && (
            <nav
              aria-label="More projects"
              className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            >
              {previous && <AdjacentLink project={previous} direction="previous" />}
              {next && <AdjacentLink project={next} direction="next" />}
            </nav>
          )}

          <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-10 border-t border-[#223031]">
            <div>
              <h2 className="font-headline font-semibold text-2xl sm:text-3xl text-[#e9efee]">
                Need something similar?
              </h2>
              <p className="text-[#a5b3b1] mt-1.5 text-[16px]">
                Tell us what takes up too much time and we&apos;ll scope it with you.
              </p>
            </div>
            <Link href="/#contact" className="rr-btn shrink-0">
              Start a project
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </footer>
    </article>
  );
}

function CaseSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section>
        <h2 className="font-headline font-semibold text-[clamp(26px,2.8vw,38px)] leading-[1.12] tracking-[-0.03em] text-[#e9efee] mb-6 border-l-2 border-[#69d8d0] pl-5">
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}

function AdjacentLink({
  project,
  direction,
}: {
  project: Project;
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group block p-6 rounded-[8px] border border-[#223031] bg-[#131c1d] hover:border-[#69d8d0]/60 transition-colors no-underline ${
        isNext ? "sm:col-start-2 sm:text-right" : ""
      }`}
    >
      <span className="font-mono-custom text-[12px] text-[#a5b3b1]">
        {isNext ? "Next project →" : "← Previous project"}
      </span>
      <span className="block font-headline font-semibold text-[20px] text-[#e9efee] group-hover:text-[#69d8d0] transition-colors mt-1.5">
        {project.title}
      </span>
    </Link>
  );
}
