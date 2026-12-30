"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import * as z from "zod";
import { hasUploads, removeOrphanedFiles, uploadedFilesOf } from "@/lib/admin/cleanup";
import { requireAdmin } from "@/lib/auth/session";
import { CONTENT_TYPES, contentTag, isContentType, parseContent, type ContentType } from "@/lib/content/registry";

/** Every write ends here, so the public pages show the change at once. */
function refresh(type: ContentType) {
  revalidateTag(contentTag(type));
  for (const path of CONTENT_TYPES[type].paths) revalidatePath(path);
}

/** The type comes from the browser, so it is checked against the registry first. */
function checkType(type: string): ContentType {
  if (!isContentType(type)) throw new Error("Unknown content type");
  return type;
}

export async function saveContent(type: string, id: string | null, values: Record<string, string>, published: boolean) {
  const { supabase } = await requireAdmin();
  const kind = checkType(type);

  const parsed = parseContent(kind, values);
  if (!parsed.success) return { error: parsed.error.issues.map((i) => i.message).join(". ") };

  const row = { ...parsed.data, published: Boolean(published) };
  const name = CONTENT_TYPES[kind].table;
  const rowId = id ? z.uuid().parse(id) : null;
  const before = rowId && hasUploads(name) ? await uploadedFilesOf(supabase, name, rowId) : [];

  const table = supabase.from(name);
  const { error } = rowId
    ? await table.update(row).eq("id", rowId).select("id").single()
    : await table.insert({ ...row, sort_order: 1000 }); // new items go last

  if (error) {
    // PGRST204: a column is missing, so the newest SQL file has not been run.
    return { error: error.code === "PGRST204" ? "The database is out of date. Run supabase/phase10-design-update.sql, then supabase/phase11-live-link.sql, in the Supabase SQL Editor, then save again." : error.message };
  }
  await removeOrphanedFiles(supabase, before); // pictures replaced or removed in this save
  refresh(kind);
  redirect(`/admin/content/${kind}`);
}

export async function toggleContent(type: string, id: string, published: boolean) {
  const { supabase } = await requireAdmin();
  const kind = checkType(type);
  const { error } = await supabase.from(CONTENT_TYPES[kind].table).update({ published }).eq("id", z.uuid().parse(id));
  if (error) throw new Error(error.message);
  refresh(kind);
}

export async function deleteContent(type: string, id: string) {
  const { supabase } = await requireAdmin();
  const kind = checkType(type);
  const name = CONTENT_TYPES[kind].table;
  const rowId = z.uuid().parse(id);
  const before = hasUploads(name) ? await uploadedFilesOf(supabase, name, rowId) : [];
  const { error } = await supabase.from(name).delete().eq("id", rowId);
  if (error) throw new Error(error.message);
  await removeOrphanedFiles(supabase, before);
  refresh(kind);
}

/** Swap with the neighbour, then renumber the whole list 0..n-1. */
export async function moveContent(type: string, id: string, step: -1 | 1) {
  const { supabase } = await requireAdmin();
  const kind = checkType(type);
  const table = CONTENT_TYPES[kind].table;

  const { data, error } = await supabase.from(table).select("id").order("sort_order").order("created_at");
  if (error) throw new Error(error.message);

  const ids: string[] = data.map((row) => row.id);
  const from = ids.indexOf(id);
  const to = from + step;
  if (from < 0 || to < 0 || to >= ids.length) return;
  [ids[from], ids[to]] = [ids[to], ids[from]];

  const results = await Promise.all(ids.map((x, i) => supabase.from(table).update({ sort_order: i }).eq("id", x)));
  const failed = results.find((r) => r.error);
  if (failed?.error) throw new Error(failed.error.message);
  refresh(kind);
}
