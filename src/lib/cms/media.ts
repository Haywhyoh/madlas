type MediaDoc = {
  url?: string | null;
  filename?: string | null;
  alt?: string | null;
};

export function getMediaUrl(
  media: number | string | MediaDoc | null | undefined,
): string | undefined {
  if (!media || typeof media === "number" || typeof media === "string") {
    return undefined;
  }

  if (media.url) {
    return media.url;
  }

  if (media.filename) {
    return `/api/media/file/${media.filename}`;
  }

  return undefined;
}

/**
 * Prefer a bundled `/images/...` asset when the CMS file is the seeded original.
 * Seeded media can go missing from the Docker volume while public/images stays in the image.
 */
export function resolveImageUrl(
  media: number | string | MediaDoc | null | undefined,
  staticUrl?: string,
): string | undefined {
  const cmsUrl = getMediaUrl(media);
  const filename =
    media && typeof media === "object" && typeof media.filename === "string"
      ? media.filename
      : undefined;

  if (staticUrl && filename && staticUrl.endsWith(`/${filename}`)) {
    return staticUrl;
  }

  return cmsUrl || staticUrl;
}

export function getMediaAlt(
  media: number | string | MediaDoc | null | undefined,
  fallback = "",
): string {
  if (!media || typeof media === "number" || typeof media === "string") {
    return fallback;
  }

  return media.alt || fallback;
}
