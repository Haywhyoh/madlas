import { sqliteAdapter } from "@payloadcms/db-sqlite";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import path from "path";
import { buildConfig } from "payload";
import sharp from "sharp";
import { fileURLToPath } from "url";

import { Machines } from "./collections/Machines";
import { Media } from "./collections/Media";
import { Posts } from "./collections/Posts";
import { Projects } from "./collections/Projects";
import { Team } from "./collections/Team";
import { Users } from "./collections/Users";
import { migrations } from "./migrations";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: "— Madlas CMS",
    },
  },
  collections: [Users, Media, Team, Projects, Machines, Posts],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || "",
  typescript: {
    outputFile: path.resolve(dirname, "payload-types.ts"),
  },
  db: sqliteAdapter({
    client: {
      url: process.env.DATABASE_URL || "file:./data/madlas.db",
    },
    // Dev: auto-push. Prod: apply committed migrations on boot.
    // Set PAYLOAD_PUSH=0 to skip push when the local SQLite schema is already current.
    push:
      process.env.NODE_ENV !== "production" &&
      process.env.PAYLOAD_PUSH !== "0",
    prodMigrations: migrations,
  }),
  sharp,
});
