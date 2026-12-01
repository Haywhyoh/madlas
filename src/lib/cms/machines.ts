import { getPayload } from "payload";
import config from "@payload-config";
import {
  workshopMachines as staticMachines,
  type WorkshopMachine,
} from "@/lib/data";
import type { Machine as PayloadMachine } from "@/payload-types";
import { getMediaAlt, resolveImageUrl } from "./media";

function mapMachine(doc: PayloadMachine): WorkshopMachine {
  const staticMatch = staticMachines.find((machine) => machine.slug === doc.slug);
  const staticByName = new Map(
    (staticMatch?.images ?? []).map((image) => {
      const filename = image.src.split("/").pop() || image.src;
      return [filename, image] as const;
    }),
  );

  const cmsImages =
    doc.images
      ?.map((row) => {
        const media = typeof row.image === "object" ? row.image : null;
        const filename =
          media && typeof media.filename === "string" ? media.filename : undefined;
        const staticImage = filename ? staticByName.get(filename) : undefined;
        const src = resolveImageUrl(media, staticImage?.src);
        if (!src) return null;
        return {
          src,
          alt: getMediaAlt(media, staticImage?.alt || doc.name),
        };
      })
      .filter((image): image is NonNullable<typeof image> => Boolean(image)) ??
    [];

  return {
    slug: doc.slug,
    name: doc.name,
    capacity: doc.capacity,
    description: doc.description,
    images: cmsImages.length > 0 ? cmsImages : (staticMatch?.images ?? []),
  };
}

export async function getWorkshopMachines(): Promise<WorkshopMachine[]> {
  try {
    const payload = await getPayload({ config });
    const result = await payload.find({
      collection: "machines",
      depth: 1,
      limit: 100,
      sort: "order",
      overrideAccess: true,
    });

    if (result.docs.length === 0) {
      return staticMachines;
    }

    return result.docs.map((doc) => mapMachine(doc));
  } catch (error) {
    console.error(
      "[cms] Failed to load workshop machines, using static data:",
      error,
    );
    return staticMachines;
  }
}
