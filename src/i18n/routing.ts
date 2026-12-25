import { defineRouting } from "next-intl/routing";

/**
 * Sajt je za sada samo na srpskom, latinicom i bez prefiksa u adresi.
 * Novi jezik: dodati ga u `locales`, napraviti messages/<jezik>.json i učitati ga u ./request.ts.
 */
export const routing = defineRouting({
  locales: ["sr-Latn"],
  defaultLocale: "sr-Latn",
  localePrefix: "as-needed",
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];

/** Putanja stranice na datom jeziku, za kanonske linkove i sitemap. */
export function localizedPath(locale: string, path: string): string {
  const clean = path.startsWith("/") ? path : `/${path}`;
  return locale === routing.defaultLocale ? clean : `/${locale}${clean}`;
}
