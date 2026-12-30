import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { findManagedFiles, findOrphans, MANAGED_BUCKETS, type ManagedFile } from "@/lib/storage-paths";

/**
 * Every table whose rows can point at an uploaded file. A file is deleted only
 * when none of them mentions it, so ADD ANY NEW TABLE WITH UPLOADS HERE.
 */
export const UPLOAD_TABLES = ["projects", "services", "testimonials"] as const;
export type UploadTable = (typeof UPLOAD_TABLES)[number];

export const hasUploads = (table: string): table is UploadTable => (UPLOAD_TABLES as readonly string[]).includes(table);

/** Uploaded files that the saved version of one row mentions. */
export async function uploadedFilesOf(supabase: SupabaseClient, table: UploadTable, id: string): Promise<ManagedFile[]> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) return [];
  const { data } = await supabase.from(table).select("*").eq("id", id).maybeSingle();
  return data ? findManagedFiles(data, url) : [];
}

/**
 * Deletes uploads that nothing mentions any more (after a replace, a remove or
 * a delete). Best effort: if any table cannot be read it deletes nothing and
 * only logs, so a save never fails because of cleanup. Drafts count as users.
 */
export async function removeOrphanedFiles(supabase: SupabaseClient, candidates: ManagedFile[]) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || candidates.length === 0) return;

  try {
    const rows: unknown[] = [];
    for (const table of UPLOAD_TABLES) {
      const { data, error } = await supabase.from(table).select("*");
      // A table that does not exist yet cannot be using a file.
      if (error && error.code !== "PGRST205" && error.code !== "42P01") {
        console.error(`[admin] Skipped file cleanup, could not read ${table}:`, error.message);
        return;
      }
      rows.push(...(data ?? []));
    }

    const orphans = findOrphans(candidates, rows, url);
    for (const bucket of MANAGED_BUCKETS) {
      const paths = orphans.filter((f) => f.bucket === bucket).map((f) => f.path);
      if (paths.length === 0) continue;
      const { error } = await supabase.storage.from(bucket).remove(paths);
      if (error) console.error(`[admin] Could not remove old files from ${bucket}:`, error.message);
    }
  } catch (err) {
    console.error("[admin] File cleanup failed:", err);
  }
}
