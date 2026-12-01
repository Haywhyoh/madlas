import type { CollectionConfig } from "payload";
import { serviceOptions } from "../lib/service-options";
import {
  revalidateProjectsAfterChange,
  revalidateProjectsAfterDelete,
} from "@/lib/cms/revalidate";

export const Projects: CollectionConfig = {
  slug: "projects",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "service", "category", "year", "updatedAt"],
    description: "Portfolio jobs shown on Projects and the homepage showcase.",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateProjectsAfterChange],
    afterDelete: [revalidateProjectsAfterDelete],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        description:
          "URL slug, e.g. northwest-filling-station → /projects/northwest-filling-station",
      },
    },
    {
      name: "service",
      type: "select",
      required: true,
      options: serviceOptions,
      admin: {
        description: "Which service this project belongs to.",
      },
    },
    {
      name: "category",
      type: "text",
      required: true,
      admin: {
        description: "Short label shown on cards (e.g. Filling Station).",
      },
    },
    {
      name: "location",
      type: "text",
      required: true,
    },
    {
      name: "year",
      type: "text",
      required: true,
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      required: true,
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: {
        description: "Lower numbers appear first.",
        position: "sidebar",
      },
    },
  ],
};
