import { createUploadUrl } from "@/app/(admin)/admin/project-actions";
import type { MediaKind } from "@/components/Admin/MediaField";
import { compressImage } from "@/lib/client/compress-image";

const MB = 1024 * 1024;

/** Shrinks images, sends the file straight to Storage and returns its public link. */
export async function uploadMedia(file: File, kind: MediaKind): Promise<string> {
  const ready = kind === "image" ? await compressImage(file) : file;
  const limit = kind === "image" ? 5 : 25;
  if (ready.size > limit * MB) {
    throw new Error(`${file.name} is over ${limit} MB${kind === "image" ? " even after shrinking" : ""}`);
  }

  const target = await createUploadUrl(kind === "image" ? "project-images" : "project-files", ready.name);
  if (!target.uploadUrl || !target.publicUrl) throw new Error(target.error ?? "could not get an upload link");

  const body = new FormData();
  body.append("cacheControl", "3600");
  body.append("", ready);
  const res = await fetch(target.uploadUrl, { method: "PUT", body });
  if (!res.ok) throw new Error(`Storage refused the file (${res.status})`);
  return target.publicUrl;
}
