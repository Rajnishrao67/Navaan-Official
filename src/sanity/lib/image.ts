import { sanityEnv } from "@/sanity/env";

/**
 * Converts a Sanity asset reference (e.g. "image-abc123-1200x800-jpg")
 * into an optimized Sanity CDN URL without requiring external SDK bloat.
 */
export function urlForSanityRef(
  assetRef?: string | null,
  width = 1200
): string | null {
  if (!assetRef || !sanityEnv.projectId) return null;

  const match = /^image-([a-f0-9]+)-(\d+x\d+)-([a-z0-9]+)$/i.exec(assetRef);
  if (!match) return null;

  const [, id, dimensions, ext] = match;
  return `https://cdn.sanity.io/images/${sanityEnv.projectId}/${sanityEnv.dataset}/${id}-${dimensions}.${ext}?w=${width}&auto=format&q=85`;
}
