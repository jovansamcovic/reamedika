import path from "node:path";
import { fileURLToPath } from "node:url";

import { postgresAdapter } from "@payloadcms/db-postgres";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { vercelBlobStorage } from "@payloadcms/storage-vercel-blob";
import { en } from "@payloadcms/translations/languages/en";
import { rsLatin } from "@payloadcms/translations/languages/rsLatin";
import { buildConfig } from "payload";
import sharp from "sharp";

import { Clinics } from "./cms/collections/clinics";
import { Doctors } from "./cms/collections/doctors";
import { Media } from "./cms/collections/media";
import { PriceGroups } from "./cms/collections/price-groups";
import { Procedures } from "./cms/collections/procedures";
import { Users } from "./cms/collections/users";

const dirname = path.dirname(fileURLToPath(import.meta.url));

/**
 * Payload CMS: admin na /admin, API na /api, u istoj Next aplikaciji.
 * Baza: Postgres (Neon), adresa iz DATABASE_URL. Fotografije: Vercel Blob kad postoji
 * BLOB_READ_WRITE_TOKEN, inače lokalni folder media/ (samo za razvoj).
 */
export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: { baseDir: dirname },
    meta: { titleSuffix: " — Rea Medika" },
    // Bez Gravatar-a (spoljni servis); urednici imaju podrazumevanu ikonicu.
    avatar: "default",
  },
  collections: [Procedures, PriceGroups, Doctors, Clinics, Media, Users],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET ?? "",
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL ?? "" },
    migrationDir: path.resolve(dirname, "cms/migrations"),
    // Šema se menja samo migracijama (npm run payload migrate:create), nikad automatski.
    push: false,
  }),
  i18n: {
    supportedLanguages: { "rs-latin": rsLatin, en },
    fallbackLanguage: "rs-latin",
  },
  graphQL: { disable: true },
  typescript: { outputFile: path.resolve(dirname, "cms/payload-types.ts") },
  sharp,
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      token: process.env.BLOB_READ_WRITE_TOKEN,
      alwaysInsertFields: true,
      // Slike idu direktno iz pregledača u Blob, pa važi i za fotografije sa telefona veće od 4,5 MB.
      clientUploads: true,
      collections: { media: { disablePayloadAccessControl: true } },
    }),
  ],
});
