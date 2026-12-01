import type { CollectionConfig } from "payload";
import path from "path";
import { fileURLToPath } from "url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export const Media: CollectionConfig = {
  slug: "media",
  access: {
    read: () => true,
  },
  fields: [
    {
      name: "alt",
      type: "text",
      required: true,
    },
  ],
  upload: {
    staticDir: path.resolve(dirname, "../../public/media"),
    mimeTypes: ["image/*"],
    displayPreview: true,
    adminThumbnail: ({ doc }) => {
      if (typeof doc?.thumbnailURL === "string" && doc.thumbnailURL) {
        return doc.thumbnailURL;
      }
      if (typeof doc?.url === "string" && doc.url) {
        return doc.url;
      }
      if (typeof doc?.filename === "string" && doc.filename) {
        return `/api/media/file/${doc.filename}`;
      }
      return "";
    },
  },
};
