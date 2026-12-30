"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { requireAdmin } from "@/lib/auth/session";
import { projectSchema } from "@/lib/project-schema";
import { PROJECTS_TAG } from "@/lib/projects";
import { removeOrphanedFiles, uploadedFilesOf } from "@/lib/admin/cleanup";

function refresh() {
  revalidateTag(PROJECTS_TAG);
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  revalidatePath("/projects/[slug]", "page");
}

export async function saveProject(id: string | null, values: Record<string, string>, published: boolean) {
  const { supabase } = await requireAdmin();
  const parsed = projectSchema.safeParse(values);
  if (!parsed.success) return { error: parsed.error.issues.map((i) => i.message).join(". ") };

  const row = { ...parsed.data, published: Boolean(published) };
  const rowId = id ? z.uuid().parse(id) : null;
  const before = rowId ? await uploadedFilesOf(supabase, "projects", rowId) : [];

  const table = supabase.from("projects");
  const { error } = rowId
    ? await table.update(row).eq("id", rowId).select("id").single()
    : await table.insert({ ...row, sort_order: 1000 }); // new projects go last

  if (error) {
    return { error: error.code === "23505" ? "That slug is already used by another project." : error.message };
  }
  await removeOrphanedFiles(supabase, before); // files replaced or removed in this save
  refresh();
  redirect("/admin");
}

export async function togglePublished(id: string, published: boolean) {
  const { supabase } = await requireAdmin();
  const { error } = await supabase.from("projects").update({ published }).eq("id", id);
  if (error) throw new Error(error.message);
  refresh();
}

export async function deleteProject(id: string) {
  const { supabase } = await requireAdmin();
  const before = await uploadedFilesOf(supabase, "projects", z.uuid().parse(id));
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) throw new Error(error.message);
  await removeOrphanedFiles(supabase, before);
  refresh();
}

/** Swap with the neighbour in the same category, then renumber that category. */
export async function moveProject(id: string, step: -1 | 1) {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.from("projects").select("id, category").order("sort_order").order("created_at");
  if (error) throw new Error(error.message);

  const category = data.find((p) => p.id === id)?.category;
  const ids: string[] = data.filter((p) => p.category === category).map((p) => p.id);
  const from = ids.indexOf(id);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];

  const results = await Promise.all(ids.map((x, i) => supabase.from("projects").update({ sort_order: i }).eq("id", x)));
  const failed = results.find((r) => r.error);
  if (failed?.error) throw new Error(failed.error.message);
  refresh();
}

/** The browser uploads straight to Storage with this one-time URL. */
export async function createUploadUrl(bucket: "project-images" | "project-files", fileName: string) {
  const { supabase } = await requireAdmin();
  const name = z.enum(["project-images", "project-files"]).parse(bucket);
  const ext = fileName.split(".").pop()?.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 8) || "bin";
  const path = `${crypto.randomUUID()}.${ext}`;
  const storage = supabase.storage.from(name);
  const { data, error } = await storage.createSignedUploadUrl(path);
  if (error) return { error: error.message };
  return { uploadUrl: data.signedUrl, publicUrl: storage.getPublicUrl(path).data.publicUrl };
}
