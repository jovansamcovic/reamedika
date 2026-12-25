import "server-only";

import { getPayload } from "payload";
import { cache } from "react";

import { hasDatabase } from "@/src/6-shared/lib/has-database";

import { DOCTORS } from "../model/data";
import type { Doctor } from "../model/types";

export const getDoctors = cache(async (): Promise<Doctor[]> => {
  if (!hasDatabase()) return DOCTORS;

  const { default: config } = await import("@payload-config");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({ collection: "doctors", sort: ["order", "id"], pagination: false });
  return docs.map(({ name, specialty, profileUrl }) => ({ name, specialty, profileUrl: profileUrl ?? "" }));
});
