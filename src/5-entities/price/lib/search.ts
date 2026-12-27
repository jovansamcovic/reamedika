import { normalize } from "@/src/6-shared/lib/normalize";

import type { PriceGroup } from "../model/types";

/** Grupe sa stavkama koje odgovaraju pretrazi. Pogodak u nazivu grupe vraća celu grupu. */
export function searchPrices(groups: PriceGroup[], query: string): PriceGroup[] {
  const needle = normalize(query.trim());
  if (!needle) return groups;
  return groups
    .map((group) =>
      normalize(group.title).includes(needle)
        ? group
        : { ...group, items: group.items.filter((item) => normalize(item.label).includes(needle)) },
    )
    .filter((group) => group.items.length > 0);
}
