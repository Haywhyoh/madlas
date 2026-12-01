import type { CollectionConfig } from "payload";
import {
  revalidatePostsAfterChange,
  revalidatePostsAfterDelete,
} from "@/lib/cms/revalidate";

export const Posts: CollectionConfig = {
  slug: "posts",
  labels: {
    singular: "Blog Post",
    plural: "Blog Posts",
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "publishedAt", "updatedAt"],
    description: "Articles shown on /blog and the homepage preview.",
  },
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [revalidatePostsAfterChange],
    afterDelete: [revalidatePostsAfterDelete],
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
        description: "URL slug, e.g. why-mill-certification-matters → /blog/why-mill-certification-matters",
      },
    },
    {
      name: "excerpt",
      type: "textarea",
      required: true,
      admin: {
        description: "Short summary shown on cards and used for SEO.",
      },
    },
    {
      name: "category",
      type: "text",
      required: true,
      admin: {
        description: "Short label on cards (e.g. Fabrication, How We Work).",
      },
    },
    {
      name: "publishedAt",
      type: "date",
      required: true,
      admin: {
        date: {
          pickerAppearance: "dayOnly",
          displayFormat: "d MMM yyyy",
        },
        position: "sidebar",
      },
    },
    {
      name: "readTime",
      type: "text",
      required: true,
      defaultValue: "5 min read",
      admin: {
        description: 'Display string, e.g. "5 min read".',
        position: "sidebar",
      },
    },
    {
      name: "author",
      type: "text",
      required: true,
      defaultValue: "Madlas Global",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "content",
      type: "richText",
      admin: {
        description:
          "Full article body. If left empty, the site shows a short fallback template.",
      },
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: {
        description: "Lower numbers appear first. Leave blank to sort by date.",
        position: "sidebar",
      },
    },
  ],
};
