import type { CollectionConfig } from "payload";
import {
  revalidateMachinesAfterChange,
  revalidateMachinesAfterDelete,
} from "@/lib/cms/revalidate";

export const Machines: CollectionConfig = {
  slug: "machines",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["images", "name", "capacity", "order", "updatedAt"],
    description: "Workshop hire machines shown on the homepage rentals section.",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidateMachinesAfterChange],
    afterDelete: [revalidateMachinesAfterDelete],
  },
  fields: [
    {
      name: "name",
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
        description: "Anchor id on the homepage, e.g. rolling-machine.",
      },
    },
    {
      name: "capacity",
      type: "text",
      required: true,
      admin: {
        description: 'Shown as capacity on the card (e.g. "1–6 mm").',
      },
    },
    {
      name: "description",
      type: "textarea",
      required: true,
    },
    {
      name: "images",
      type: "array",
      labels: {
        singular: "Image",
        plural: "Images",
      },
      admin: {
        description: "Optional. Leave empty to show the placeholder card.",
        components: {
          Cell: "/components/admin/MachineImagesCell#MachineImagesCell",
          RowLabel: "/components/admin/MachineImageRowLabel#MachineImageRowLabel",
        },
      },
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          displayPreview: true,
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
