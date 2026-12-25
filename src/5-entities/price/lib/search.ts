import { normalize } from "@/src/6-shared/lib/normalize";

import type { PriceGroup, PriceItem } from "../model/types";

export type PriceHit = PriceItem & { group: string };

export function searchPrices(groups: PriceGroup[], query: string): PriceHit[] {
  const needle = normalize(query.trim());
  if (!needle) return [];
  return groups.flatMap((group) =>
    group.items
      .filter((item) => normalize(`${group.title} ${item.label}`).includes(needle))
      .map((item) => ({ ...item, group: group.title })),
  );
}
