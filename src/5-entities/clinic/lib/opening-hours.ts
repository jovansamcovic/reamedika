import { normalize } from "@/src/6-shared/lib/normalize";

/** Ponedeljak = 0 … nedelja = 6. */
const DAYS = ["pon", "uto", "sre", "cet", "pet", "sub", "ned"];

export type OpenDay = { from: number; to: number } | null;

/**
 * „Pon–pet 9–21 h, sub 9–15 h“ → radno vreme po danima; null kad tekst nije u tom obliku,
 * pa zakazivanje tada ne zaključava nijedan termin.
 */
export function parseHours(text: string): OpenDay[] | null {
  const week: OpenDay[] = DAYS.map(() => null);
  for (const part of normalize(text).split(",")) {
    const match = part.trim().match(/^(svakog dana|[a-z]{3}(?:\s*[–-]\s*[a-z]{3})?)\s+(\d{1,2})\s*[–-]\s*(\d{1,2})(?:\s*h)?$/);
    if (!match) return null;
    const [first, last = first] = match[1] === "svakog dana" ? ["pon", "ned"] : match[1].split(/\s*[–-]\s*/);
    const start = DAYS.indexOf(first);
    const end = DAYS.indexOf(last);
    if (start < 0 || end < start) return null;
    for (let day = start; day <= end; day++) week[day] = { from: Number(match[2]), to: Number(match[3]) };
  }
  return week;
}
