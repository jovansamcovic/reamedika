import "server-only";

import { getPayload } from "payload";
import { cache } from "react";

import { hasDatabase } from "@/src/6-shared/lib/has-database";

import { parseCoordinates } from "../lib/coordinates";
import { CLINICS } from "../model/data";
import type { Clinic } from "../model/types";

export const getClinics = cache(async (): Promise<Clinic[]> => {
  if (!hasDatabase()) return CLINICS;

  const { default: config } = await import("@payload-config");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({ collection: "clinics", sort: ["order", "id"], pagination: false });
  return docs.map(({ name, city, country, address, hours, surgery, phone, coordinates }) => ({
    name,
    city,
    country,
    address,
    hours,
    surgery,
    phone,
    position: parseCoordinates(coordinates),
  }));
});
