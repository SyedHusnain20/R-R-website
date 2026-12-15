/**
 * Shrinks big photos and screenshots in the browser before they are uploaded,
 * so the 5 MB limit is rarely hit and pages load faster.
 * Browser-only (uses canvas). GIF and AVIF files are left alone.
 */
export const MAX_EDGE = 2000;
const SKIP_BELOW_BYTES = 400 * 1024;

/** Scale (width, height) down so the longer side is at most `max`. Never scales up. */
export function fitWithin(width: number, height: number, max = MAX_EDGE) {
  const longest = Math.max(width, height);
  if (longest <= max) return { width, height, scaled: false };
  const ratio = max / longest;
  return { width: Math.round(width * ratio), height: Math.round(height * ratio), scaled: true };
}

export async function compressImage(file: File): Promise<File> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type) || typeof createImageBitmap !== "function") return file;

  try {
    const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
    const { width, height, scaled } = fitWithin(bitmap.width, bitmap.height);

    // Already small enough: keep the original bytes untouched.
    if (!scaled && file.size <= SKIP_BELOW_BYTES) {
      bitmap.close();
      return file;
    }

    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    if (!context) {
      bitmap.close();
      return file;
    }
    context.drawImage(bitmap, 0, 0, width, height);
    bitmap.close();

    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
    // Browsers that can't encode WebP return PNG instead; only keep a real saving.
    if (!blob || blob.type !== "image/webp" || blob.size >= file.size) return file;

    return new File([blob], `${file.name.replace(/\.[^.]+$/, "")}.webp`, { type: "image/webp" });
  } catch {
    return file;
  }
}
