import { getPayload } from "payload";
import config from "@payload-config";
import {
  featuredTeam as staticFeaturedTeam,
  team as staticTeam,
  type TeamMember,
} from "@/lib/data";
import type { Team as PayloadTeam } from "@/payload-types";
import { resolveImageUrl } from "./media";

function mapTeamMember(doc: PayloadTeam): TeamMember {
  const staticMatch = staticTeam.find((member) => member.name === doc.name);
  const image = resolveImageUrl(
    typeof doc.photo === "object" ? doc.photo : null,
    staticMatch?.image,
  );

  return {
    name: doc.name,
    role: doc.role,
    initials: doc.initials,
    image,
    imagePosition: doc.imagePosition || staticMatch?.imagePosition || undefined,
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

    return result.docs.map((doc) => mapTeamMember(doc));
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
