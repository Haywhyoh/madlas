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
      displayPreview: true,
      admin: {
        description: "Cover image used on cards and as the main project photo.",
      },
    },
    {
      name: "gallery",
      type: "array",
      labels: {
        singular: "Image",
        plural: "Gallery Images",
      },
      admin: {
        description: "Extra photos shown on the project detail page.",
      },
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          displayPreview: true,
        },
        {
          name: "caption",
          type: "text",
        },
      ],
    },
    {
      name: "videos",
      type: "array",
      labels: {
        singular: "Video",
        plural: "Videos",
      },
      admin: {
        description: "YouTube videos for this project. Paste a normal YouTube link.",
      },
      fields: [
        {
          name: "url",
          type: "text",
          required: true,
          admin: {
            description:
              "YouTube watch, share, shorts, or embed URL (e.g. https://www.youtube.com/watch?v=…).",
          },
        },
        {
          name: "title",
          type: "text",
          admin: {
            description: "Optional label shown above the video.",
          },
        },
      ],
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
