"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Motion/Reveal";
import { canOptimizeImage, safeUrl } from "@/lib/media";
import { getProjectIcon } from "@/lib/icons";
import type { Project } from "@/lib/types";

function selectFourProjects(projects: Project[]) {
  const large: Project[] = [];
  const small: Project[] = [];
  const used = new Set<string>();

  for (const p of projects) {
    if (p.showcaseSlot === "large" && large.length < 2) {
      large.push(p);
      used.add(p.id);
    }
  }
  for (const p of projects) {
    if (p.showcaseSlot === "small" && small.length < 2 && !used.has(p.id)) {
      small.push(p);
      used.add(p.id);
    }
  }
  // Fill any remaining slots from the top published projects so we always show up to 2 large + 2 small.
  for (const p of projects) {
    if (used.has(p.id)) continue;
    if (large.length < 2) {
      large.push(p);
      used.add(p.id);
    } else if (small.length < 2) {
      small.push(p);
      used.add(p.id);
    }
    if (large.length === 2 && small.length === 2) break;
  }

  return { large, small };
}

function StageVisual({
  project,
  variant,
}: {
  project: Project;
  variant: "large-a" | "large-b" | "small-a" | "small-b";
}) {
  const isShariahEase = project.slug === "shariahease";
  const rawCover = safeUrl(project.coverImage);
  // Use the extracted option-1-globe ShariahEase screenshot by default (unless a custom Supabase image was uploaded).
  const cover =
    isShariahEase && (!rawCover || rawCover.includes("lh3.googleusercontent.com"))
      ? "/projects/shariahease-desktop.png"
      : rawCover;
  const Icon = getProjectIcon(project.icon);
  const steps = project.workflowSteps.filter((s) => s.title?.trim()).slice(0, 4);

  const stageClass =
    variant === "large-a"
      ? "rr-stage rr-stage-1"
      : variant === "large-b"
        ? "rr-stage rr-stage-2"
        : variant === "small-a"
          ? "rr-stage rr-stage-sm-a"
          : "rr-stage rr-stage-sm-b";

  if (cover) {
    const isLarge = variant === "large-a" || variant === "large-b";
    return (
      <div className={stageClass}>
        <div
          data-tilt
          className={`rr-scr absolute rounded-[8px] overflow-hidden bg-[#0a1112] ${
            isLarge
              ? isShariahEase
                ? "left-[6%] sm:left-[7%] top-[10%] sm:top-[11%] w-[124%] sm:w-[78%] aspect-[16/10]"
                : "left-[6%] right-[6%] sm:left-[7%] sm:right-[10%] top-[11%] bottom-[-10%] sm:bottom-[-14%]"
              : "left-[8%] right-[-8%] top-[12%] bottom-[-10%]"
          }`}
        >
          <div className="relative w-full h-full">
            <Image
              src={cover}
              alt={`${project.title} preview`}
              fill
              sizes={isLarge ? "(max-width: 900px) 100vw, 84vw" : "(max-width: 640px) 100vw, 48vw"}
              className="object-cover object-top"
              unoptimized={!canOptimizeImage(cover)}
            />
          </div>
        </div>
        {isLarge && isShariahEase && (
          <div className="absolute right-[5%] sm:right-[6%] bottom-[-6%] sm:bottom-[-8%] w-[32%] sm:w-[19%] aspect-[700/1515] rounded-[18px] sm:rounded-[26px] overflow-hidden border-[4px] sm:border-[5px] border-[#2a3839] shadow-[0_40px_80px_rgba(0,0,0,0.65)] bg-[#070b0c]">
            <Image
              src="/projects/shariahease-phone.png"
              alt="ShariahEase on mobile"
              fill
              sizes="(max-width: 640px) 32vw, 19vw"
              className="object-cover object-top"
            />
          </div>
        )}
      </div>
    );
  }

  // Engineered fallback when no cover image is uploaded yet: show the workflow flow (option-1 style)
  if (steps.length > 0) {
    return (
      <div className={`${stageClass} flex items-center p-[clamp(24px,3.5vw,56px)]`}>
        <ol className="grid relative w-full max-w-[680px]">
          {steps.map((step, i) => (
            <li
              key={`${project.id}-step-${i}`}
              className="relative grid grid-cols-[minmax(4.8em,auto)_1fr] gap-5 items-center py-[clamp(10px,1.4vw,18px)] pl-[38px]"
            >
              <span
                aria-hidden="true"
                className={`absolute left-[3px] top-1/2 -translate-y-1/2 w-[13px] h-[13px] rounded-full z-10 ${
                  i === steps.length - 1 ? "bg-[#fbba6b]" : "bg-[#69d8d0]"
                }`}
              />
              {i < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="absolute left-[9px] top-1/2 h-full w-px bg-[#69d8d0]/70"
                />
              )}
              <b className="font-headline font-semibold text-[clamp(17px,1.5vw,23px)] leading-tight text-[#e9efee]">
                {step.title}
              </b>
              <span className="text-[15px] text-[#b7c5c3] line-clamp-2">
                {step.description}
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }

  // Clean architectural fallback with project icon & metrics/tech preview
  return (
    <div className={`${stageClass} flex items-center justify-center p-8`}>
      <div
        data-tilt
        className="rr-scr w-full max-w-[540px] rounded-[8px] border border-white/10 bg-[#070b0c]/80 backdrop-blur-sm p-7 sm:p-10"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="w-12 h-12 rounded-[6px] border border-[#69d8d0]/40 bg-[#69d8d0]/10 flex items-center justify-center text-[#69d8d0]">
            <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
          </div>
          {project.tag && (
            <span className="font-mono-custom text-[12px] text-[#fbba6b] tracking-wide">
              {project.tag}
            </span>
          )}
        </div>
        <p className="font-headline font-semibold text-2xl sm:text-3xl text-[#e9efee] leading-tight">
          {project.title}
        </p>
        {project.techs.length > 0 && (
          <p className="font-mono-custom text-[13px] text-[#69d8d0] mt-4">
            {project.techs.slice(0, 4).join(" · ")}
          </p>
        )}
      </div>
    </div>
  );
}

export default function SelectedWork({ projects }: { projects: Project[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const { large, small } = selectFourProjects(projects);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm) return;

    const screens = Array.from(root.querySelectorAll<HTMLElement>("[data-tilt]"));

    const onScroll = () => {
      for (const el of screens) {
        const parent = el.parentElement;
        if (!parent) continue;
        const rect = parent.getBoundingClientRect();
        const p = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 0.78)));
        el.style.setProperty("--p", p.toFixed(3));
      }
    };

    const cleanupPointer: (() => void)[] = [];
    for (const el of screens) {
      const stage = el.parentElement;
      if (!stage) continue;
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        const rect = stage.getBoundingClientRect();
        el.style.setProperty("--x", ((e.clientX - rect.left) / rect.width - 0.5).toFixed(3));
        el.style.setProperty("--y", ((e.clientY - rect.top) / rect.height - 0.5).toFixed(3));
      };
      const onLeave = () => {
        el.style.setProperty("--x", "0");
        el.style.setProperty("--y", "0");
      };
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
      cleanupPointer.push(() => {
        stage.removeEventListener("pointermove", onMove);
        stage.removeEventListener("pointerleave", onLeave);
      });
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cleanupPointer.forEach((fn) => fn());
    };
  }, [projects]);

  if (large.length === 0 && small.length === 0) return null;

  return (
    <section
      ref={sectionRef}
      id="work"
      className="rr-section pt-[clamp(60px,7vw,120px)] bg-[#070b0c]"
    >
      <Reveal className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="rr-h2 text-[#e9efee]">Selected work</h2>
        <p className="font-mono-custom text-[13px] text-[#a5b3b1]">
          0{large.length + small.length} featured case studies
        </p>
      </Reveal>

      {/* 2 Large Full-Width Projects (one per row) */}
      {large.map((project, idx) => {
        const liveUrl = safeUrl(project.liveUrl);
        return (
          <Reveal key={project.id} delay={idx * 0.08} className="mt-[clamp(40px,4.5vw,72px)] group">
            <article>
            <Link
              href={`/projects/${project.slug}`}
              className="block rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbba6b]"
              aria-label={`View ${project.title} case study`}
            >
              <StageVisual
                project={project}
                variant={idx === 0 ? "large-a" : "large-b"}
              />
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr_1fr] gap-y-3 gap-x-12 mt-[26px] items-start">
              <h3 className="rr-h3 text-[#e9efee]">
                <Link
                  href={`/projects/${project.slug}`}
                  className="no-underline hover:text-[#69d8d0] transition-colors"
                >
                  {project.title}
                </Link>
              </h3>

              <p className="text-[#a5b3b1] leading-[1.6] max-w-[38em]">
                {project.tagline}
              </p>

              <div className="flex flex-col items-start gap-2">
                {project.techs.length > 0 && (
                  <p className="font-mono-custom text-[14px] leading-[1.55] text-[#69d8d0]">
                    {project.techs.slice(0, 4).join(", ")}
                  </p>
                )}
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="rr-link inline-flex items-center gap-1 min-h-[40px] font-semibold text-[15px]"
                  >
                    Read case study
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-[#a5b3b1] hover:text-[#fbba6b] transition-colors inline-flex items-center min-h-[40px]"
                    >
                      Live demo
                    </a>
                  )}
                </div>
              </div>
            </div>
            </article>
          </Reveal>
        );
      })}

      {/* 2 Smaller Projects (side-by-side in one row) */}
      {small.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(24px,2.5vw,44px)] mt-[clamp(56px,6vw,96px)]">
          {small.map((project, idx) => {
            const liveUrl = safeUrl(project.liveUrl);
            return (
              <Reveal key={project.id} delay={idx * 0.1} className="group flex flex-col">
              <article className="flex flex-col flex-1">
                <Link
                  href={`/projects/${project.slug}`}
                  className="block rounded-[8px] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#fbba6b]"
                  aria-label={`View ${project.title} case study`}
                >
                  <StageVisual
                    project={project}
                    variant={idx === 0 ? "small-a" : "small-b"}
                  />
                </Link>

                <h3 className="rr-h3 text-[#e9efee] mt-6 mb-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="no-underline hover:text-[#69d8d0] transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="text-[#a5b3b1] leading-[1.6] line-clamp-3">
                  {project.tagline}
                </p>

                {project.techs.length > 0 && (
                  <p className="font-mono-custom text-[14px] leading-[1.55] text-[#69d8d0] mt-3">
                    {project.techs.slice(0, 4).join(", ")}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 mt-1">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="rr-link inline-flex items-center gap-1 min-h-[40px] font-semibold text-[15px]"
                  >
                    Read case study
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                  {liveUrl && (
                    <a
                      href={liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-[#a5b3b1] hover:text-[#fbba6b] transition-colors inline-flex items-center min-h-[40px]"
                    >
                      Live demo
                    </a>
                  )}
                </div>
              </article>
              </Reveal>
            );
          })}
        </div>
      )}
    </section>
  );
}
