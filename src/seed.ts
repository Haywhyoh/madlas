import path from "path";
import { fileURLToPath } from "url";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  blogPosts as staticPosts,
  projects as staticProjects,
  team as staticTeam,
  workshopMachines as staticMachines,
} from "./lib/data";
import type { Project as PayloadProject } from "./payload-types";

type ServiceSlug = PayloadProject["service"];

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);
const publicDir = path.resolve(dirname, "../public");

async function createMediaFromPublic(
  payload: Awaited<ReturnType<typeof getPayload>>,
  relativePath: string,
  alt: string,
) {
  const filePath = path.join(publicDir, relativePath.replace(/^\//, ""));

  return payload.create({
    collection: "media",
    data: { alt },
    filePath,
    overrideAccess: true,
  });
}

async function seed() {
  const payload = await getPayload({ config });

  const existingTeam = await payload.find({
    collection: "team",
    limit: 1,
    overrideAccess: true,
  });
  const existingProjects = await payload.find({
    collection: "projects",
    limit: 1,
    overrideAccess: true,
  });
  const existingMachines = await payload.find({
    collection: "machines",
    limit: 1,
    overrideAccess: true,
  });
  const existingPosts = await payload.find({
    collection: "posts",
    limit: 1,
    overrideAccess: true,
  });

  if (existingTeam.totalDocs === 0) {
    console.log("Seeding team members...");
    for (const [index, member] of staticTeam.entries()) {
      let photoId: number | undefined;

      if (member.image) {
        try {
          const media = await createMediaFromPublic(
            payload,
            member.image,
            member.name,
          );
          photoId = media.id;
        } catch (error) {
          console.warn(`Could not upload photo for ${member.name}:`, error);
        }
      }

      await payload.create({
        collection: "team",
        data: {
          name: member.name,
          role: member.role,
          initials: member.initials,
          photo: photoId,
          imagePosition: member.imagePosition,
          featured: Boolean(member.featured),
          order: index + 1,
        },
        overrideAccess: true,
      });
    }
    console.log(`Seeded ${staticTeam.length} team members.`);
  } else {
    console.log("Team collection already has data — skipping.");
  }

  if (existingProjects.totalDocs === 0) {
    console.log("Seeding projects...");
    for (const [index, project] of staticProjects.entries()) {
      const media = await createMediaFromPublic(
        payload,
        project.image,
        project.title,
      );

      await payload.create({
        collection: "projects",
        data: {
          title: project.title,
          slug: project.slug,
          service: project.serviceSlug as ServiceSlug,
          category: project.category,
          location: project.location,
          year: project.year,
          summary: project.summary,
          image: media.id,
          order: index + 1,
        },
        overrideAccess: true,
      });
    }
    console.log(`Seeded ${staticProjects.length} projects.`);
  } else {
    console.log("Projects already exist — syncing service links...");
    for (const project of staticProjects) {
      const existing = await payload.find({
        collection: "projects",
        limit: 1,
        where: { slug: { equals: project.slug } },
        overrideAccess: true,
      });
      const doc = existing.docs[0];
      if (!doc) continue;

      const service = project.serviceSlug as ServiceSlug;
      if (doc.service !== service) {
        await payload.update({
          collection: "projects",
          id: doc.id,
          data: { service },
          overrideAccess: true,
        });
        console.log(`Linked ${project.slug} → ${service}`);
      }
    }
  }

  if (existingMachines.totalDocs === 0) {
    console.log("Seeding workshop machines...");
    for (const [index, machine] of staticMachines.entries()) {
      const imageRows: { image: number }[] = [];

      for (const image of machine.images) {
        try {
          const media = await createMediaFromPublic(
            payload,
            image.src,
            image.alt,
          );
          imageRows.push({ image: media.id });
        } catch (error) {
          console.warn(`Could not upload image for ${machine.name}:`, error);
        }
      }

      await payload.create({
        collection: "machines",
        data: {
          name: machine.name,
          slug: machine.slug,
          capacity: machine.capacity,
          description: machine.description,
          images: imageRows,
          order: index + 1,
        },
        overrideAccess: true,
      });
    }
    console.log(`Seeded ${staticMachines.length} workshop machines.`);
  } else {
    console.log("Machines collection already has data — skipping.");
  }

  if (existingPosts.totalDocs === 0) {
    console.log("Seeding blog posts...");
  } else {
    console.log("Posts collection has data — syncing missing slugs...");
  }

  let createdPosts = 0;
  for (const [index, post] of staticPosts.entries()) {
    const existing = await payload.find({
      collection: "posts",
      limit: 1,
      where: { slug: { equals: post.slug } },
      overrideAccess: true,
    });
    if (existing.docs[0]) continue;

    await payload.create({
      collection: "posts",
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        category: post.category,
        publishedAt: post.date,
        readTime: post.readTime,
        author: post.author,
        order: index + 1,
      },
      overrideAccess: true,
    });
    createdPosts += 1;
  }
  console.log(
    createdPosts > 0
      ? `Seeded ${createdPosts} blog posts.`
      : "All static blog posts already exist — skipping.",
  );

  console.log("Seed complete.");
  process.exit(0);
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
