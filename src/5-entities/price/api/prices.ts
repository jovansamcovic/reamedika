import "server-only";

import { getPayload } from "payload";
import { cache } from "react";

import { hasDatabase } from "@/src/6-shared/lib/has-database";

import { PRICE_GROUPS } from "../model/data";
import type { PriceGroup } from "../model/types";

export const getPriceGroups = cache(async (): Promise<PriceGroup[]> => {
  if (!hasDatabase()) return PRICE_GROUPS;

  const { default: config } = await import("@payload-config");
  const payload = await getPayload({ config });
  const { docs } = await payload.find({ collection: "price-groups", sort: ["order", "id"], pagination: false });
  return docs.map(({ title, note, items }) => ({ title, note: note ?? "", items: items.map(({ label, price }) => ({ label, price })) }));
});
