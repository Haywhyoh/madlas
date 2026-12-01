import { revalidatePath } from "next/cache";
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from "payload";

const teamPaths = ["/", "/team", "/about"];
const projectPaths = ["/", "/projects"];
const machinePaths = ["/", "/services", "/contact"];
const postPaths = ["/", "/blog"];

function revalidate(paths: string[]) {
  try {
    for (const path of paths) {
      revalidatePath(path);
    }
  } catch {
    // Outside a Next.js request (e.g. seed script) there is no cache store.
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

export const revalidateMachinesAfterChange: CollectionAfterChangeHook = ({
  doc,
}) => {
  revalidate(machinePaths);
  return doc;
};

export const revalidateMachinesAfterDelete: CollectionAfterDeleteHook = ({
  doc,
}) => {
  revalidate(machinePaths);
  return doc;
};

export const revalidatePostsAfterChange: CollectionAfterChangeHook = ({
  doc,
}) => {
  revalidate(postPaths);
  if (doc?.slug) {
    revalidatePath(`/blog/${doc.slug}`);
  }
  return doc;
};

export const revalidatePostsAfterDelete: CollectionAfterDeleteHook = ({
  doc,
}) => {
  revalidate(postPaths);
  if (doc?.slug) {
    revalidatePath(`/blog/${doc.slug}`);
  }
  return doc;
};
