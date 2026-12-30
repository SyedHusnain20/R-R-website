import { unstable_cache } from "next/cache";
import { knowledgeBase, type KnowledgeChunk } from "@/lib/chatbot/knowledge";
import { CONTENT_TYPES, CONTENT_TYPE_KEYS, contentTag, type ContentType } from "@/lib/content/registry";
import { SEED_PROCESS_STEPS, SEED_SERVICES } from "@/lib/content-seed";
import { FAQS, type FaqItem } from "@/lib/faq";
import { createPublicClient, isSupabaseConfigured } from "@/lib/supabase/public";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string | null;
  imageUrl?: string | null;
  projectUrl?: string | null;
  liveUrl?: string | null;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  authorName: string;
  authorRole: string;
  company: string;
  imageUrl?: string | null;
}

export interface Experience {
  id: string;
  person: string;
  role: string;
  organization: string;
  location: string;
  period: string;
  description: string;
}

export interface Faq extends FaqItem {
  id: string;
}

type Row = Record<string, unknown>;
const str = (value: unknown) => (typeof value === "string" ? value : "");

const mappers = {
  services: (r: Row): Service => ({
    id: str(r.id),
    title: str(r.title),
    description: str(r.description),
    icon: str(r.icon) || null,
    imageUrl: str(r.image_url) || null,
    projectUrl: str(r.project_url) || null,
    liveUrl: str(r.live_url) || null,
  }),
  "process-steps": (r: Row): ProcessStep => ({ id: str(r.id), title: str(r.title), description: str(r.description) }),
  testimonials: (r: Row): Testimonial => ({
    id: str(r.id),
    quote: str(r.quote),
    authorName: str(r.author_name),
    authorRole: str(r.author_role),
    company: str(r.company),
    imageUrl: str(r.image_url) || null,
  }),
  experience: (r: Row): Experience => ({
    id: str(r.id),
    person: str(r.person),
    role: str(r.role),
    organization: str(r.organization),
    location: str(r.location),
    period: str(r.period),
    description: str(r.description),
  }),
  faqs: (r: Row): Faq => ({ id: str(r.id), q: str(r.question), a: str(r.answer) }),
  "chatbot-knowledge": (r: Row): KnowledgeChunk => ({
    id: str(r.id),
    title: str(r.title),
    keywords: Array.isArray(r.keywords) ? r.keywords.map(str) : [],
    content: str(r.content),
  }),
} satisfies Record<ContentType, (row: Row) => unknown>;

/** Built-in content for the sections that existed before Phase 9. Testimonials and Experience have none. */
const SEEDS: Partial<Record<ContentType, Row[]>> = {
  services: SEED_SERVICES.map((s, i) => ({ id: `seed-service-${i}`, ...s })),
  "process-steps": SEED_PROCESS_STEPS.map((s, i) => ({ id: `seed-step-${i}`, ...s })),
  "chatbot-knowledge": knowledgeBase.map((chunk) => ({ ...chunk })),
  faqs: FAQS.map(({ q, a }, i) => ({ id: `seed-faq-${i}`, question: q, answer: a })),
};

/** Thrown when the table does not exist yet (the Phase 9 SQL has not been run). Never cached. */
class MissingTableError extends Error {}

async function fetchPublishedRows(type: ContentType): Promise<Row[]> {
  const supabase = createPublicClient();
  if (!supabase) throw new Error("Supabase is not configured");

  const { data, error } = await supabase
    .from(CONTENT_TYPES[type].table)
    .select("*")
    .eq("published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    // PGRST205: not in the API schema cache. 42P01: relation does not exist.
    if (error.code === "PGRST205" || error.code === "42P01") throw new MissingTableError(error.message);
    throw new Error(error.message);
  }
  return (data ?? []) as Row[];
}

// Cached for an hour; the admin panel busts it at once through the tag.
const cachedFetch = Object.fromEntries(
  CONTENT_TYPE_KEYS.map((type) => [
    type,
    unstable_cache(() => fetchPublishedRows(type), [`content:${type}:published`], {
      tags: [contentTag(type)],
      revalidate: 3600,
    }),
  ])
) as Record<ContentType, () => Promise<Row[]>>;

const warned = new Set<string>();
function warnOnce(key: string, message: string) {
  if (warned.has(key) || process.env.NODE_ENV !== "production") return;
  warned.add(key);
  console.warn(message);
}

/**
 * Published rows of one content type, in display order.
 * - Supabase not configured: the built-in content (or nothing for new sections).
 * - Table not created yet: the same built-in content, with a warning.
 * - Any other database error THROWS, so an outage never shows outdated content
 *   (same rule as projects: Next.js keeps the last good page instead).
 */
async function load(type: ContentType): Promise<Row[]> {
  if (!isSupabaseConfigured()) {
    warnOnce("unconfigured", "[content] Supabase variables are missing. Showing built-in content.");
    return SEEDS[type] ?? [];
  }
  try {
    return await cachedFetch[type]();
  } catch (error) {
    if (error instanceof MissingTableError) {
      warnOnce(type, `[content] Table for "${type}" does not exist yet. Run supabase/phase9-schema.sql. Showing built-in content.`);
      return SEEDS[type] ?? [];
    }
    throw error;
  }
}

export async function getServices(): Promise<Service[]> {
  return (await load("services")).map(mappers.services);
}

export async function getProcessSteps(): Promise<ProcessStep[]> {
  return (await load("process-steps")).map(mappers["process-steps"]);
}

export async function getTestimonials(): Promise<Testimonial[]> {
  return (await load("testimonials")).map(mappers.testimonials);
}

export async function getExperiences(): Promise<Experience[]> {
  return (await load("experience")).map(mappers.experience);
}

export async function getFaqs(): Promise<Faq[]> {
  return (await load("faqs")).map(mappers.faqs);
}

export async function getChatbotKnowledge(): Promise<KnowledgeChunk[]> {
  return (await load("chatbot-knowledge")).map(mappers["chatbot-knowledge"]);
}
