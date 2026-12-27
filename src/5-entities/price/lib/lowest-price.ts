import type { PriceItem } from "../model/types";

const amount = (price: string) => Number(price.split(/[–-]/)[0].replace(/\D/g, "")) || Infinity;

/** Najniža cena u grupi, bez gornje granice raspona: „30.000–36.000“ → „30.000“. */
export function lowestPrice(items: PriceItem[]): string | null {
  if (items.length === 0) return null;
  const cheapest = items.reduce((a, b) => (amount(b.price) < amount(a.price) ? b : a));
  return cheapest.price.split(/[–-]/)[0];
}
