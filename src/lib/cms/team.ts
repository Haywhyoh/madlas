import { getPayload } from "payload";
import config from "@payload-config";
import {
  featuredTeam as staticFeaturedTeam,
  team as staticTeam,
  type TeamMember,
} from "@/lib/data";
import { getMediaUrl } from "./media";

function mapTeamMember(doc: {
  name: string;
  role: string;
  initials: string;
  photo?: unknown;
  imagePosition?: string | null;
  featured?: boolean | null;
}): TeamMember {
  return {
    name: doc.name,
    role: doc.role,
    initials: doc.initials,
    image: getMediaUrl(doc.photo as Parameters<typeof getMediaUrl>[0]),
    imagePosition: doc.imagePosition || undefined,
    featured: Boolean(doc.featured),
  };
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "team",
      depth: 1,
      limit: 100,
      sort: "order",
      overrideAccess: true,
    });

    if (result.docs.length === 0) {
      return staticTeam;
    }

    return result.docs.map(mapTeamMember);
  } catch (error) {
    console.error("[cms] Failed to load team members, using static data:", error);
    return staticTeam;
  }
}

export async function getFeaturedTeam(): Promise<TeamMember[]> {
  const members = await getTeamMembers();
  const featured = members.filter((member) => member.featured);
  return featured.length > 0 ? featured : staticFeaturedTeam;
}
