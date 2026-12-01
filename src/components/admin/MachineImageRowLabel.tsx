"use client";

import type { RowLabelProps } from "@payloadcms/ui";
import { useRowLabel } from "@payloadcms/ui";
import React from "react";

type MediaPreview = {
  url?: string | null;
  thumbnailURL?: string | null;
  filename?: string | null;
  alt?: string | null;
};

function mediaUrl(media: number | string | MediaPreview | null | undefined): string | null {
  if (!media || typeof media === "number" || typeof media === "string") {
    return null;
  }

  if (media.thumbnailURL) return media.thumbnailURL;
  if (media.url) return media.url;
  if (media.filename) return `/media/${media.filename}`;
  return null;
}

export function MachineImageRowLabel(_props: RowLabelProps) {
  const { data, rowNumber } = useRowLabel<{
    image?: number | string | MediaPreview | null;
  }>();

  const src = mediaUrl(data?.image);
  const label =
    typeof data?.image === "object" && data.image?.alt
      ? data.image.alt
      : `Image ${String(rowNumber).padStart(2, "0")}`;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      {src ? (
        <img
          src={src}
          alt=""
          style={{
            width: 36,
            height: 36,
            objectFit: "cover",
            borderRadius: 6,
            border: "1px solid var(--theme-elevation-150)",
            background: "var(--theme-elevation-50)",
          }}
        />
      ) : (
        <span
          style={{
            width: 36,
            height: 36,
            borderRadius: 6,
            border: "1px dashed var(--theme-elevation-150)",
            display: "inline-block",
          }}
        />
      )}
      <span>{label}</span>
    </div>
  );
}
