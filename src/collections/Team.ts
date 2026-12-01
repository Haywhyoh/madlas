import type { CollectionConfig } from "payload";
import {
  revalidateTeamAfterChange,
  revalidateTeamAfterDelete,
} from "@/lib/cms/revalidate";

export const Team: CollectionConfig = {
  slug: "team",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "role", "featured", "updatedAt"],
    description: "People shown on the Team page and homepage leadership strip.",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateTeamAfterChange],
    afterDelete: [revalidateTeamAfterDelete],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "role",
      type: "text",
      required: true,
    },
    {
      name: "initials",
      type: "text",
      required: true,
      admin: {
        description: "Fallback when no photo is uploaded (e.g. AOS).",
      },
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
    },
    {
      name: "imagePosition",
      type: "text",
      admin: {
        description:
          'Optional CSS object-position for tall portraits (e.g. "center 18%").',
      },
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: {
        description: "Show in the homepage leadership strip.",
        position: "sidebar",
      },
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
