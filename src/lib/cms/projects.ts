import { getPayload } from "payload";
import config from "@payload-config";
import { projects as staticProjects, type Project } from "@/lib/data";
import { getMediaUrl } from "./media";

function mapProject(doc: {
  title: string;
  slug: string;
  service?: string | null;
  category: string;
  location: string;
  year: string;
  summary: string;
  image?: unknown;
}): Project {
  const image =
    getMediaUrl(doc.image as Parameters<typeof getMediaUrl>[0]) ||
    "/images/tanker-trailer-red-side-landing-legs.jpg";

  const staticMatch = staticProjects.find((project) => project.slug === doc.slug);

  return {
    title: doc.title,
    slug: doc.slug,
    serviceSlug: doc.service || staticMatch?.serviceSlug || "",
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

export async function getProjectsByService(
  serviceSlug: string,
): Promise<Project[]> {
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
      return result.docs.map(mapProject);
    }
  } catch (error) {
    console.error(
      "[cms] Failed to load projects by service, using static data:",
      error,
    );
  }

  return staticProjects.filter((project) => project.serviceSlug === serviceSlug);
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
