"use client";

import { useEffect, useState } from "react";
import EngineeringTracks from "@/components/EngineeringTracks";
import Projects from "@/components/Projects";
import type { CategoryKey } from "@/lib/categories";
import type { Project } from "@/lib/types";

export type ProjectFilter = "all" | CategoryKey;

/**
 * Shares the active project filter between the two engineering track cards
 * and the featured projects tabs. Server-fetched projects are passed in.
 */
export default function Portfolio({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("all");

  // Header niche links jump to the track cards; pre-select the matching work.
  // Next.js <Link> uses pushState for hash navigation, so listen for clicks as
  // well as hashchange/popstate to keep the tabs in sync.
  useEffect(() => {
    const filterForHash = (hash: string): ProjectFilter | null => {
      if (hash === "#automation") return "business";
      if (hash === "#ai-software") return "ai-software";
      if (hash === "#work" || hash === "#projects") return "all";
      return null;
    };

    const syncFromLocation = () => {
      const next = filterForHash(window.location.hash);
      if (next) setFilter(next);
    };

    const handleClick = (event: MouseEvent) => {
      const anchor = (event.target as HTMLElement | null)?.closest("a[href]");
      if (!anchor) return;
      const hash = new URL(anchor.getAttribute("href") ?? "", window.location.origin).hash;
      const next = filterForHash(hash);
      if (next) setFilter(next);
    };

    syncFromLocation();
    window.addEventListener("hashchange", syncFromLocation);
    window.addEventListener("popstate", syncFromLocation);
    document.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("hashchange", syncFromLocation);
      window.removeEventListener("popstate", syncFromLocation);
      document.removeEventListener("click", handleClick);
    };
  }, []);

  const selectTrack = (key: CategoryKey) => {
    setFilter(key);
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <EngineeringTracks onSelectTrack={selectTrack} />
      <Projects projects={projects} filter={filter} onFilterChange={setFilter} />
    </>
  );
}
