"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Motion/Reveal";
import type { Service } from "@/lib/content";
import { getProjectIcon } from "@/lib/icons";
import { canOptimizeImage, safeUrl } from "@/lib/media";

function ServiceLink({
  href,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
  ariaLabel?: string;
}) {
  const isInternal = href.startsWith("/");
  if (isInternal) {
    return (
      <Link href={href} className={className} aria-label={ariaLabel}>
        {children}
      </Link>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </a>
  );
}

export default function ServicesSection({ services }: { services: Service[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>("[data-spotlight]"));
    const cleanups: (() => void)[] = [];

    for (const card of cards) {
      const onMove = (e: PointerEvent) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - r.left}px`);
        card.style.setProperty("--my", `${e.clientY - r.top}px`);
        card.style.setProperty("--glow-o", "1");
      };
      const onLeave = () => {
        card.style.setProperty("--glow-o", "0");
      };
      card.addEventListener("pointermove", onMove);
      card.addEventListener("pointerleave", onLeave);
      cleanups.push(() => {
        card.removeEventListener("pointermove", onMove);
        card.removeEventListener("pointerleave", onLeave);
      });
    }

    return () => cleanups.forEach((fn) => fn());
  }, [services]);

  if (services.length === 0) return null;

  // Match option-1's featured last row when count === 4 (3 cards + 1 wide horizontal card).
  const hasWideLast = services.length === 4;
  // Clean grid balance for other counts (e.g. 2, 3, 5, 6, 8).
  const gridCols =
    services.length === 2 || services.length === 8
      ? "grid-cols-1 md:grid-cols-2"
      : "grid-cols-1 md:grid-cols-2 lg:grid-cols-3";

  return (
    <section id="services" className="rr-section bg-[#0d1415] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 w-64 h-64 circuit-bg opacity-15 rotate-180 pointer-events-none"
      />

      <Reveal className="flex flex-wrap items-end justify-between gap-4 relative z-10">
        <h2 className="rr-h2 text-[#e9efee]">What we built</h2>
        <p className="text-[#a5b3b1] max-w-[30em] text-[16px]">
          Each service pairs with a real build. Open any card to inspect the project or case study.
        </p>
      </Reveal>

      <div
        ref={gridRef}
        className={`grid ${gridCols} gap-[clamp(14px,1.5vw,24px)] mt-[clamp(36px,4.5vw,72px)] relative z-10`}
      >
        {services.map((service, index) => {
          const Icon = getProjectIcon(service.icon);
          const imageUrl = safeUrl(service.imageUrl);
          const projectUrl = safeUrl(service.projectUrl);
          const isWide = hasWideLast && index === services.length - 1;

          const mediaContent = (
            <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[6px] border border-[#223031] bg-[#070b0c] transition-colors duration-300 group-hover:border-[#69d8d0]/40">
              {imageUrl ? (
                <Image
                  src={imageUrl}
                  alt={`${service.title} project preview`}
                  fill
                  sizes={
                    isWide
                      ? "(max-width: 768px) 100vw, 48vw"
                      : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.045]"
                  unoptimized={!canOptimizeImage(imageUrl)}
                />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 bg-[radial-gradient(80%_90%_at_50%_0%,rgba(105,216,208,0.14),transparent_70%),#081011] transition-colors duration-500 group-hover:bg-[radial-gradient(90%_100%_at_50%_0%,rgba(105,216,208,0.22),transparent_72%),#091314]">
                  <div className="w-12 h-12 rounded-[6px] border border-[#69d8d0]/35 bg-[#69d8d0]/8 flex items-center justify-center text-[#69d8d0] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110 group-hover:border-[#69d8d0]/70 group-hover:bg-[#69d8d0]/15">
                    <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                  </div>
                  <span className="font-mono-custom text-[12px] text-[#a5b3b1]/85 tracking-wide transition-colors duration-300 group-hover:text-[#e9efee]">
                    {service.title}
                  </span>
                </div>
              )}
            </div>
          );

          return (
            /* Outer Reveal handles ONLY scroll-in animation so hover transitions are instant and silky. */
            <Reveal
              key={service.id}
              delay={Math.min((index % 3) * 0.08, 0.24)}
              y={28}
              className={isWide ? "md:col-span-2 lg:col-span-3" : "h-full"}
            >
              <article
                data-spotlight
                style={{ ["--glow-o" as string]: 0 }}
                className={`group relative overflow-hidden h-full rounded-[8px] border border-[#223031]/85 bg-[#131c1d] p-[clamp(18px,1.9vw,30px)] flex flex-col will-change-transform transition-[transform,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:border-[#69d8d0]/55 hover:shadow-[0_18px_40px_-14px_rgba(0,0,0,0.6),0_0_24px_-6px_rgba(105,216,208,0.22)] ${
                  isWide
                    ? "grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center p-[clamp(22px,3.2vw,52px)]"
                    : ""
                }`}
              >
                {/* Smooth fading radial mouse spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 transition-opacity duration-300 ease-out"
                  style={{
                    opacity: "var(--glow-o, 0)",
                    background:
                      "radial-gradient(420px circle at var(--mx, 50%) var(--my, 50%), rgba(105, 216, 208, 0.14), transparent 68%)",
                  }}
                />

                {isWide ? (
                  <>
                    <div className="relative z-10 flex flex-col items-start">
                      <h3 className="rr-h3 text-[#e9efee] mb-3 transition-colors duration-250 group-hover:text-[#69d8d0]">
                        {service.title}
                      </h3>
                      <p className="text-[#a5b3b1] leading-[1.6] max-w-[34em]">
                        {service.description}
                      </p>
                      {projectUrl && (
                        <ServiceLink
                          href={projectUrl}
                          className="rr-link inline-flex items-center gap-1.5 min-h-[44px] mt-4 font-semibold text-[15px]"
                        >
                          Open project
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </ServiceLink>
                      )}
                    </div>
                    <div className="relative z-10 w-full">
                      {projectUrl ? (
                        <ServiceLink
                          href={projectUrl}
                          ariaLabel={`Open project for ${service.title}`}
                          className="block rounded-[6px]"
                        >
                          {mediaContent}
                        </ServiceLink>
                      ) : (
                        mediaContent
                      )}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="relative z-10 mb-6">
                      {projectUrl ? (
                        <ServiceLink
                          href={projectUrl}
                          ariaLabel={`Open project for ${service.title}`}
                          className="block rounded-[6px]"
                        >
                          {mediaContent}
                        </ServiceLink>
                      ) : (
                        mediaContent
                      )}
                    </div>
                    <h3 className="relative z-10 rr-h3 text-[#e9efee] mb-2 transition-colors duration-250 group-hover:text-[#69d8d0]">
                      {service.title}
                    </h3>
                    <p className="relative z-10 text-[#a5b3b1] leading-[1.6] flex-1">
                      {service.description}
                    </p>
                    {projectUrl && (
                      <div className="relative z-10 mt-4 pt-1">
                        <ServiceLink
                          href={projectUrl}
                          className="rr-link inline-flex items-center gap-1.5 min-h-[40px] font-semibold text-[15px]"
                        >
                          Open project
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                        </ServiceLink>
                      </div>
                    )}
                  </>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
