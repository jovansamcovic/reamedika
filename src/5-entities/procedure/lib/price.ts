import type { ProcedureOption } from "../model/types";

/** „30.000–36.000“ → 30000 */
const lowest = (price: string) => Number(price.split(/[–-]/)[0].replace(/\D/g, "")) || Infinity;

/** Najniža cena procedure, kako je upisana („7.200“); null kad cena nema. */
export function fromPrice(options: ProcedureOption[]): string | null {
  if (options.length === 0) return null;
  const cheapest = options.reduce((a, b) => (lowest(b.price) < lowest(a.price) ? b : a));
  return cheapest.price.split(/[–-]/)[0].trim();
}
