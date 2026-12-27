"use client";

import { CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import { CATEGORY_LIST } from "@/lib/categories";
import type { Project } from "@/lib/types";
import type { ProjectFilter } from "@/components/Portfolio";
import ProjectCard from "./ProjectCard";

const highlights = [
  { title: "99.9% Uptime", desc: "Architecture designed for resilience." },
  { title: "Zero Tech Debt", desc: "Clean code principles as standard." },
  { title: "Rapid Prototyping", desc: "MVP delivery in weeks, not months." },
  { title: "Global Standard", desc: "ISO-certified security frameworks." },
];

const filterTabs: { key: ProjectFilter; label: string; activeClass: string }[] = [
  {
    key: "all",
    label: "All",
    activeClass: "bg-primary text-on-primary border-primary",
  },
  {
    key: "business",
    label: "Automation & Analytics",
    activeClass: "bg-secondary text-on-secondary border-secondary",
  },
  {
    key: "ai-software",
    label: "AI & Software",
    activeClass: "bg-primary text-on-primary border-primary",
  },
];

/**
 * Displays published case studies grouped by category with synchronized track
 * filter tabs driven by Portfolio.
 */
export default function Projects({
  projects,
  filter,
  onFilterChange,
}: {
  projects: Project[];
  filter: ProjectFilter;
  onFilterChange: (next: ProjectFilter) => void;
}) {
  const groups = CATEGORY_LIST.filter((category) => filter === "all" || category.key === filter)
    .map((category) => ({
      category,
      projects: projects.filter((p) => p.category === category.key),
    }))
    .filter((g) => g.projects.length > 0);

  return (
    <section
      id="projects"
      className="scroll-mt-24 py-24 max-w-[1280px] mx-auto px-5 md:px-8 lg:px-[64px]"
    >
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
        <h2 className="font-headline text-3xl sm:text-4xl md:text-5xl uppercase border-l-4 border-secondary pl-6 font-bold tracking-tight">
          Technical Case Studies
        </h2>

        <div
          role="tablist"
          aria-label="Filter case studies by engineering track"
          className="flex flex-wrap gap-2"
        >
          {filterTabs.map((tab) => {
            const isActive = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onFilterChange(tab.key)}
                className={`px-4 py-2 rounded-sm border font-mono-custom text-[11px] uppercase tracking-wider font-semibold transition-all cursor-pointer whitespace-nowrap ${isActive
                    ? tab.activeClass
                    : "border-outline-variant/40 bg-surface-container-low/60 text-on-surface-variant hover:border-primary/50 hover:text-on-surface"
                  }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {groups.length === 0 ? (
        <p className="text-on-surface-variant font-body text-sm mb-24">
          New case studies are on the way. Check back soon.
        </p>
      ) : (
        <motion.div
          key={filter}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex flex-col gap-20 mb-24"
        >
          {groups.map(({ category, projects: categoryProjects }) => (
            <div key={category.key}>
              <div className={`border-l-2 pl-5 mb-8 ${category.style.bar}`}>
                <h3 className="font-headline text-2xl md:text-3xl font-bold tracking-tight">
                  {category.name}
                </h3>
                <p className="text-on-surface-variant font-body text-sm leading-relaxed mt-2 max-w-[640px]">
                  {category.description}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[24px]">
                {categoryProjects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            </div>
          ))}
        </motion.div>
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
