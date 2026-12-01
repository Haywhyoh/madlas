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
    return `/media/${media.filename}`;
  }

  return undefined;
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
