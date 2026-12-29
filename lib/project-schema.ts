import * as z from "zod";
import { CATEGORY_KEYS } from "@/lib/categories";
import { PROJECT_ICON_NAMES } from "@/lib/icons";
import { getVideoEmbedUrl, safeUrl } from "@/lib/media";
import { splitPair } from "@/lib/pairs";
import type { ProjectRow } from "@/lib/types";

/** Shared by the admin form and the server action. Form values are all strings. */
const lines = (v: string) => v.split("\n").map((s) => s.trim()).filter(Boolean);
export const slugify = (v: string) =>
  v.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

const text = z.string().trim().default("");
const optional = text.transform((v) => v || null);
const link = optional.refine((v) => !v || safeUrl(v), "Enter a full https:// link");
const list = text.transform(lines);

export const projectSchema = z
  .object({
    title: z.string().trim().min(1, "Title is required"),
    slug: text.transform(slugify),
    tagline: text,
    category: z.enum(CATEGORY_KEYS),
    tag: text,
    icon: z.enum(PROJECT_ICON_NAMES).or(z.literal("")).default("").transform((v) => v || null),
    showcase_slot: z.enum(["large", "small"]).or(z.literal("")).default("").transform((v) => v || null),
    cover_image: link,
    techs: list,
    description: text,
    workflow_steps: list
      .transform((l) => l.map(splitPair).map(([title, description]) => ({ title, description })))
      .refine((steps) => steps.every((s) => s.title), "Every workflow step needs a title"),
    workflow_image: link,
    problem: optional,
    solution: optional,
    results: optional,
    metrics: list
      .transform((l) => l.map(splitPair).map(([value, label]) => ({ value, label })))
      .refine((metrics) => metrics.every((m) => m.value && m.label), "Every metric needs a value and a label"),
    video_url: optional.refine((v) => !v || getVideoEmbedUrl(v), "Use a YouTube or Vimeo link"),
    gallery_images: list.refine((l) => l.every((u) => safeUrl(u)), "Each gallery line must be a link"),
    presentation_url: link,
    live_url: link,
    repo_url: link,
    client: optional,
    year: text.refine((v) => !v || /^(19|20)\d\d$/.test(v), "Enter a 4-digit year").transform((v) => (v ? Number(v) : null)),
  })
  .transform((p) => ({ ...p, slug: p.slug || slugify(p.title) }))
  .refine((p) => p.slug, { message: "Enter a slug using letters or numbers", path: ["slug"] });

/** Database row back to form strings. */
export function toValues(row: ProjectRow | null): Record<string, string> {
  if (!row) return { category: "business", showcase_slot: "" };
  const values = Object.fromEntries(Object.entries(row).map(([k, v]) => [k, String(v ?? "")]));
  return {
    ...values,
    showcase_slot: row.showcase_slot ?? "",
    techs: (row.techs ?? []).join("\n"),
    gallery_images: (row.gallery_images ?? []).join("\n"),
    workflow_steps: (row.workflow_steps ?? []).map((s) => `${s.title} | ${s.description}`).join("\n"),
    metrics: (row.metrics ?? []).map((m) => `${m.value} | ${m.label}`).join("\n"),
  };
}
