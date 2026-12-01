import { getPayload } from "payload";
import config from "@payload-config";
import {
  projects as staticProjects,
  type Project as SiteProject,
  type ProjectGalleryImage,
  type ProjectVideo,
} from "@/lib/data";
import type { Project as PayloadProject } from "@/payload-types";
import { getMediaAlt, resolveImageUrl } from "./media";
import { getYoutubeId } from "@/lib/youtube";

function mapProject(doc: PayloadProject): SiteProject {
  const staticMatch = staticProjects.find((project) => project.slug === doc.slug);
  const image =
    resolveImageUrl(
      typeof doc.image === "object" ? doc.image : null,
      staticMatch?.image,
    ) || "/images/tanker-trailer-red-side-landing-legs.jpg";

  const gallery: ProjectGalleryImage[] = [];
  for (const row of doc.gallery ?? []) {
    const media = typeof row.image === "object" ? row.image : null;
    const src = resolveImageUrl(media);
    if (!src) continue;
    gallery.push({
      src,
      alt: getMediaAlt(media, doc.title),
      ...(row.caption ? { caption: row.caption } : {}),
    });
  }

  const videos: ProjectVideo[] = [];
  for (const row of doc.videos ?? []) {
    if (!row.url || !getYoutubeId(row.url)) continue;
    videos.push({
      url: row.url,
      ...(row.title ? { title: row.title } : {}),
    });
  }

  return {
    title: doc.title,
    slug: doc.slug,
    serviceSlug: doc.service || staticMatch?.serviceSlug || "",
    category: doc.category,
    location: doc.location,
    year: doc.year,
    summary: doc.summary,
    image,
    gallery,
    videos,
  };
}

export async function getProjects(): Promise<SiteProject[]> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "projects",
      depth: 1,
      limit: 100,
      sort: "order",
      overrideAccess: true,
    });

    if (result.docs.length === 0) {
      return staticProjects;
    }

    return result.docs.map((doc) => mapProject(doc));
  } catch (error) {
    console.error("[cms] Failed to load projects, using static data:", error);
    return staticProjects;
  }
}

export async function getProjectsByService(
  serviceSlug: string,
): Promise<SiteProject[]> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "projects",
      depth: 1,
      limit: 100,
      sort: "order",
      where: {
        service: {
          equals: serviceSlug,
        },
      },
      overrideAccess: true,
    });

    if (result.docs.length > 0) {
      return result.docs.map((doc) => mapProject(doc));
    }
  } catch (error) {
    console.error(
      "[cms] Failed to load projects by service, using static data:",
      error,
    );
  }

  return staticProjects.filter((project) => project.serviceSlug === serviceSlug);
}

export async function getProjectBySlug(
  slug: string,
): Promise<SiteProject | null> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "projects",
      depth: 1,
      limit: 1,
      where: {
        slug: {
          equals: slug,
        },
      },
      overrideAccess: true,
    });

    if (result.docs[0]) {
      return mapProject(result.docs[0]);
    }
  } catch (error) {
    console.error("[cms] Failed to load project by slug, using static data:", error);
  }

  return staticProjects.find((project) => project.slug === slug) ?? null;
}
