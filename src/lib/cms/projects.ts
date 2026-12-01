import { getPayload } from "payload";
import config from "@payload-config";
import { projects as staticProjects, type Project } from "@/lib/data";
import { getMediaUrl } from "./media";

function mapProject(doc: {
  title: string;
  slug: string;
  category: string;
  location: string;
  year: string;
  summary: string;
  image?: unknown;
}): Project {
  const image =
    getMediaUrl(doc.image as Parameters<typeof getMediaUrl>[0]) ||
    "/images/tanker-trailer-red-side-landing-legs.jpg";

  return {
    title: doc.title,
    slug: doc.slug,
    category: doc.category,
    location: doc.location,
    year: doc.year,
    summary: doc.summary,
    image,
  };
}

export async function getProjects(): Promise<Project[]> {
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

    return result.docs.map(mapProject);
  } catch (error) {
    console.error("[cms] Failed to load projects, using static data:", error);
    return staticProjects;
  }
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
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
