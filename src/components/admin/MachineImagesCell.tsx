"use client";

import type { DefaultCellComponentProps } from "payload";
import React, { useEffect, useState } from "react";

type MediaPreview = {
  id?: number | string;
  url?: string | null;
  thumbnailURL?: string | null;
  filename?: string | null;
  alt?: string | null;
};

type ImageRow = {
  image?: number | string | MediaPreview | null;
};

function mediaUrl(media: ImageRow["image"]): string | null {
  if (!media || typeof media === "number" || typeof media === "string") {
    return null;
  }

  if (media.thumbnailURL) return media.thumbnailURL;
  if (media.url) return media.url;
  if (media.filename) return `/api/media/file/${media.filename}`;
  return null;
}

function mediaId(media: ImageRow["image"]): string | null {
  if (typeof media === "number" || typeof media === "string") {
    return String(media);
  }
  if (media && typeof media === "object" && media.id != null) {
    return String(media.id);
  }
  return null;
}

export function MachineImagesCell({ cellData }: DefaultCellComponentProps) {
  const rows = (Array.isArray(cellData) ? cellData : []) as ImageRow[];
  const [previews, setPreviews] = useState<string[]>(() =>
    rows.map((row) => mediaUrl(row.image)).filter((url): url is string => Boolean(url)),
  );

  useEffect(() => {
    let cancelled = false;

    async function resolvePreviews() {
      const resolved: string[] = [];

      for (const row of rows.slice(0, 3)) {
        const direct = mediaUrl(row.image);
        if (direct) {
          resolved.push(direct);
          continue;
        }

        const id = mediaId(row.image);
        if (!id) continue;

        try {
          const response = await fetch(`/api/media/${id}?depth=0`, {
            credentials: "include",
          });
          if (!response.ok) continue;
          const doc = (await response.json()) as MediaPreview;
          const url = mediaUrl(doc);
          if (url) resolved.push(url);
        } catch {
          // Ignore failed lookups in the list view.
        }
      }

      if (!cancelled) {
        setPreviews(resolved);
      }
    }

    void resolvePreviews();

    return () => {
      cancelled = true;
    };
  }, [cellData]);

  if (previews.length === 0) {
    return <span style={{ opacity: 0.45 }}>—</span>;
  }

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
      {previews.map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          style={{
            width: 40,
            height: 40,
            objectFit: "cover",
            borderRadius: 6,
            border: "1px solid var(--theme-elevation-150)",
            background: "var(--theme-elevation-50)",
          }}
        />
      ))}
      {rows.length > previews.length ? (
        <span style={{ fontSize: 12, opacity: 0.6 }}>
          +{rows.length - previews.length}
        </span>
      ) : null}
    </div>
  );
}
