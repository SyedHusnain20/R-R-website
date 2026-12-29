import { unstable_cache } from "next/cache";
import { createPublicClient, isSupabaseConfigured } from "@/lib/supabase/public";
import { SEED_PROJECTS } from "@/lib/projects-seed";
import { isCategoryKey, CATEGORY_LIST, type CategoryKey } from "@/lib/categories";
import type { Project, ProjectRow, ShowcaseSlot } from "@/lib/types";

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
    showcaseSlot: row.showcase_slot === "large" || row.showcase_slot === "small" ? (row.showcase_slot as ShowcaseSlot) : null,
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

let warnedAboutSeed = false;

/**
 * All published projects.
 * - Supabase configured: reads from the database (cached). If the database
 *   cannot be reached this THROWS. It never falls back to the seed list, so a
 *   project you deleted or unpublished can't come back during an outage.
 *   Next.js then keeps serving the last good page (and the last good data
 *   cache), and a deploy made while the database is down fails instead of
 *   shipping an empty or outdated Projects section.
 * - Supabase not configured (env vars missing, e.g. a fresh local checkout):
 *   uses the built-in seed list so the site still renders.
 */
async function loadProjects(): Promise<Project[]> {
  if (!isSupabaseConfigured()) {
    if (!warnedAboutSeed && process.env.NODE_ENV === "production") {
      warnedAboutSeed = true;
      console.warn(
        "[projects] NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY are missing. Showing the built-in seed projects."
      );
    }
    return seedFallback();
  }

  return fetchPublishedCached();
}

export async function getPublishedProjects(): Promise<Project[]> {
  return loadProjects();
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
 * Drafts are never returned (the admin preview page fetches them with the
 * signed-in client). A database error is thrown, not turned into null, so a
 * 404 can never be cached for a page that really exists.
 */
export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const projects = await loadProjects();
  return projects.find((p) => p.slug === slug) ?? null;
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
