import type { PriceGroup, PriceItem } from "../model/types";

/** „Podočnjaci“ → „podocnjaci“, da pretraga radi i bez kvačica. */
const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/đ/g, "dj")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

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
