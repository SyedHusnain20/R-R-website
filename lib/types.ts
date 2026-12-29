import type { CategoryKey } from "@/lib/categories";

export interface WorkflowStep {
  title: string;
  description: string;
}

export interface Metric {
  /** e.g. "60%" */
  value: string;
  /** e.g. "less audit time" */
  label: string;
}

export type ShowcaseSlot = "large" | "small";

/** A project as used by the website (camelCase). */
export interface Project {
  id: string;
  slug: string;
  title: string;
  /** Short text shown on the card */
  tagline: string;
  category: CategoryKey;
  /** Small badge text on the card, e.g. "FinTech" */
  tag: string;
  coverImage: string | null;
  /** Name from PROJECT_ICONS, used when there is no cover image */
  icon: string | null;
  techs: string[];
  sortOrder: number;
  published: boolean;
  /** Optional home page Selected Work slot: 'large' (full-width) or 'small' (paired). */
  showcaseSlot?: ShowcaseSlot | null;

  /** Markdown */
  description: string;
  workflowSteps: WorkflowStep[];
  workflowImage: string | null;

  /** Case study (all Markdown, all optional) */
  problem: string | null;
  solution: string | null;
  results: string | null;
  metrics: Metric[];

  /** YouTube or Vimeo link */
  videoUrl: string | null;
  galleryImages: string[];
  /** PDF (previewable) or PPTX (download) */
  presentationUrl: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  client: string | null;
  year: number | null;
  /** Last save, from the database. Seed projects have none. */
  updatedAt?: string;
}

/** The row shape in the `projects` table (snake_case). */
export interface ProjectRow {
  updated_at?: string;
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: CategoryKey;
  tag: string;
  cover_image: string | null;
  icon: string | null;
  techs: string[] | null;
  sort_order: number;
  published: boolean;
  showcase_slot?: string | null;
  description: string;
  workflow_steps: WorkflowStep[] | null;
  workflow_image: string | null;
  problem: string | null;
  solution: string | null;
  results: string | null;
  metrics: Metric[] | null;
  video_url: string | null;
  gallery_images: string[] | null;
  presentation_url: string | null;
  live_url: string | null;
  repo_url: string | null;
  client: string | null;
  year: number | null;
}
