import { unstable_cache } from "next/cache";
import { createPublicClient, isSupabaseConfigured } from "@/lib/supabase/public";
import { SEED_PROJECTS } from "@/lib/projects-seed";
import { isCategoryKey, CATEGORY_LIST, type CategoryKey } from "@/lib/categories";
import type { Project, ProjectRow } from "@/lib/types";

/** Cache tag. The admin panel calls revalidateTag(PROJECTS_TAG) after every save. */
export const PROJECTS_TAG = "projects";

/** Convert a database row (snake_case) into the shape the site uses. */
export function mapRowToProject(row: ProjectRow): Project {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    tagline: row.tagline ?? "",
    // Guard against bad data so a typo in the DB can never crash the page.
    category: isCategoryKey(row.category) ? row.category : "ai-software",
    tag: row.tag ?? "",
    coverImage: row.cover_image,
    icon: row.icon,
    techs: row.techs ?? [],
    sortOrder: row.sort_order ?? 0,
    published: row.published,
    description: row.description ?? "",
    workflowSteps: row.workflow_steps ?? [],
    workflowImage: row.workflow_image,
    problem: row.problem,
    solution: row.solution,
    results: row.results,
    metrics: row.metrics ?? [],
    videoUrl: row.video_url,
    galleryImages: row.gallery_images ?? [],
    presentationUrl: row.presentation_url,
    liveUrl: row.live_url,
    repoUrl: row.repo_url,
    client: row.client,
    year: row.year,
    updatedAt: row.updated_at,
  };
}

/** Fetches every published project, ordered. Throws on a database error. */
async function fetchPublishedFromDb(): Promise<Project[]> {
  const supabase = createPublicClient();
  if (!supabase) throw new Error("Supabase is not configured");

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return (data as ProjectRow[]).map(mapRowToProject);
}

// Cached for an hour, but the admin panel busts it instantly via PROJECTS_TAG.
const fetchPublishedCached = unstable_cache(fetchPublishedFromDb, ["projects:published"], {
  tags: [PROJECTS_TAG],
  revalidate: 3600,
});

function seedFallback(): Project[] {
  return [...SEED_PROJECTS]
    .filter((p) => p.published)
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

/**
 * All published projects.
 * - Supabase configured: reads from the database (cached).
 * - Not configured, or the database is unreachable: falls back to the
 *   built-in seed list so the website never renders an empty section
 *   because of an outage. `degraded` is true in the unreachable case.
 */
async function loadProjects(): Promise<{ projects: Project[]; degraded: boolean }> {
  if (!isSupabaseConfigured()) return { projects: seedFallback(), degraded: false };

  try {
    return { projects: await fetchPublishedCached(), degraded: false };
  } catch (err) {
    console.error("[projects] Falling back to seed data:", err);
    return { projects: seedFallback(), degraded: true };
  }
}

export async function getPublishedProjects(): Promise<Project[]> {
  return (await loadProjects()).projects;
}

/** Published projects grouped by category, in display order. */
export async function getProjectsByCategory() {
  const projects = await getPublishedProjects();
  return CATEGORY_LIST.map((category) => ({
    category,
    projects: projects.filter((p) => p.category === category.key),
  }));
}

/**
 * One published project, or null when there is no such page.
 * Drafts are never returned. The Phase 5 draft preview should fetch with the
 * signed-in server client on an admin route and render <ProjectDetail />.
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const { projects, degraded } = await loadProjects();
  const project = projects.find((p) => p.slug === slug) ?? null;

  // During a database outage we can't know whether the project exists. Throwing
  // (instead of returning null) stops a 404 from being cached for a real page.
  if (!project && degraded) throw new Error(`Could not load project "${slug}"`);
  return project;
}

/**
 * Previous and next project, following the home page order (category by
 * category) and wrapping around at the ends.
 */
export async function getAdjacentProjects(slug: string) {
  const ordered = (await getProjectsByCategory()).flatMap((g) => g.projects);
  const index = ordered.findIndex((p) => p.slug === slug);
  const total = ordered.length;

  if (index === -1 || total < 2) return { previous: null, next: null };
  return {
    // With only two projects, "previous" and "next" would be the same one.
    previous: total > 2 ? ordered[(index - 1 + total) % total] : null,
    next: ordered[(index + 1) % total],
  };
}

export type { CategoryKey };
