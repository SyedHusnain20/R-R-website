/**
 * Finds files that the admin upload flow stored in Supabase Storage, so
 * replaced or deleted ones can be cleaned up.
 *
 * Safety rules, because this decides what gets DELETED:
 * - only URLs on this project's own Supabase origin count,
 * - only the two project buckets count,
 * - only names the upload flow generates (`<uuid>.<ext>`) count, so a file
 *   someone added by hand in the Supabase dashboard is never touched.
 */
export const MANAGED_BUCKETS = ["project-images", "project-files"] as const;
export type ManagedBucket = (typeof MANAGED_BUCKETS)[number];

export interface ManagedFile {
  bucket: ManagedBucket;
  path: string;
}

const UUID = "[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}";

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Every managed file mentioned anywhere in `value` (a string or any JSON value, so Markdown text counts too). */
export function findManagedFiles(value: unknown, supabaseUrl: string): ManagedFile[] {
  let origin: string;
  try {
    origin = new URL(supabaseUrl).origin;
  } catch {
    return [];
  }

  const text = typeof value === "string" ? value : JSON.stringify(value ?? null);
  const pattern = new RegExp(
    `${escapeRegExp(origin)}/storage/v1/object/public/(${MANAGED_BUCKETS.join("|")})/(${UUID}\\.[a-z0-9]{1,8})`,
    "gi"
  );

  const found = new Map<string, ManagedFile>();
  for (const match of text.matchAll(pattern)) {
    const bucket = match[1].toLowerCase() as ManagedBucket;
    const path = match[2].toLowerCase();
    found.set(`${bucket}/${path}`, { bucket, path });
  }
  return [...found.values()];
}

/** The candidates that `stillUsed` (everything that is saved now) no longer mentions. */
export function findOrphans(candidates: ManagedFile[], stillUsed: unknown, supabaseUrl: string): ManagedFile[] {
  const used = new Set(findManagedFiles(stillUsed, supabaseUrl).map((f) => `${f.bucket}/${f.path}`));
  return candidates.filter((f) => !used.has(`${f.bucket}/${f.path}`));
}
