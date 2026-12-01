import { revalidatePath } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";

const teamPaths = ["/", "/team", "/about"];
const projectPaths = ["/", "/projects"];

function revalidate(paths: string[]) {
  for (const path of paths) {
    revalidatePath(path);
  }
}

export const revalidateTeamAfterChange: CollectionAfterChangeHook = ({ doc }) => {
  revalidate(teamPaths);
  return doc;
};

export const revalidateTeamAfterDelete: CollectionAfterDeleteHook = ({ doc }) => {
  revalidate(teamPaths);
  return doc;
};

export const revalidateProjectsAfterChange: CollectionAfterChangeHook = ({
  doc,
}) => {
  revalidate(projectPaths);
  if (doc?.slug) {
    revalidatePath(`/projects/${doc.slug}`);
  }
  return doc;
};

export const revalidateProjectsAfterDelete: CollectionAfterDeleteHook = ({
  doc,
}) => {
  revalidate(projectPaths);
  if (doc?.slug) {
    revalidatePath(`/projects/${doc.slug}`);
  }
  return doc;
};
