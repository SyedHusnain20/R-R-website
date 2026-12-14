/**
 * Helpers for URLs that come from the database (typed in by the admin).
 * They keep a bad value from breaking a page or injecting an unsafe link.
 */

/** Only http(s) links and site-relative paths are allowed (blocks `javascript:` etc.). */
export function safeUrl(value: string | null | undefined): string | null {
  const url = value?.trim();
  if (!url) return null;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  try {
    const { protocol } = new URL(url);
    return protocol === "https:" || protocol === "http:" ? url : null;
  } catch {
    return null;
  }
}

/**
 * Turn a YouTube or Vimeo link into an embeddable player URL.
 * Returns null for anything unrecognised, so the video section is hidden.
 */
export function getVideoEmbedUrl(value: string | null | undefined): string | null {
  if (!value) return null;

  let url: URL;
  try {
    url = new URL(value.trim());
  } catch {
    return null;
  }

  const host = url.hostname.replace(/^(www|m)\./, "");
  const parts = url.pathname.split("/").filter(Boolean);

  if (host === "youtu.be" || host === "youtube.com" || host === "youtube-nocookie.com") {
    let id: string | null | undefined = null;
    if (host === "youtu.be") id = parts[0];
    else if (parts[0] === "watch") id = url.searchParams.get("v");
    else if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1];

    return id && /^[\w-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  }

  if (host === "vimeo.com" || host === "player.vimeo.com") {
    const index = parts.findIndex((p) => /^\d+$/.test(p));
    if (index === -1) return null;
    // Unlisted videos carry a second "hash" part that the player needs.
    const hash = url.searchParams.get("h") ?? parts[index + 1];
    const query = hash && /^[\da-f]+$/i.test(hash) ? `?h=${hash}` : "";
    return `https://player.vimeo.com/video/${parts[index]}${query}`;
  }

  return null;
}

export function isPdfUrl(url: string): boolean {
  return /\.pdf$/i.test(url.split(/[?#]/)[0]);
}

/**
 * Browsers ignore the `download` attribute for files on another domain, so ask
 * Supabase Storage to send the file as a download instead.
 */
export function getDownloadUrl(url: string): string {
  if (!url.includes(".supabase.co/storage/")) return url;
  return `${url}${url.includes("?") ? "&" : "?"}download=`;
}

/**
 * next/image throws for hosts missing from `remotePatterns` in next.config.ts.
 * Images from any other host are shown unoptimised instead of crashing the page.
 */
export function canOptimizeImage(src: string): boolean {
  if (src.startsWith("/")) return true;
  try {
    const { protocol, hostname, pathname } = new URL(src);
    if (protocol !== "https:") return false;
    if (hostname === "lh3.googleusercontent.com") return true;
    return /^[^.]+\.supabase\.co$/.test(hostname) && pathname.startsWith("/storage/v1/object/public/");
  } catch {
    return false;
  }
}
