import type { MetadataRoute } from "next";

import { localizedPath, routing } from "@/src/i18n/routing";
import { getProcedures } from "@/src/5-entities/procedure/api/procedures";
import { SITE_URL } from "@/src/6-shared/config";

type Page = { path: string; priority: number; changeFrequency: "weekly" | "monthly" };

/** Kao i stranice: da nova procedura iz admina uđe i bez novog deploy-a. */
export const revalidate = 3600;

const PAGES: Page[] = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/cenovnik/", priority: 0.9, changeFrequency: "weekly" },
  { path: "/zakazivanje/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/usluge/", priority: 0.9, changeFrequency: "monthly" },
  { path: "/o-nama/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/kontakt/", priority: 0.7, changeFrequency: "monthly" },
  { path: "/blog/", priority: 0.6, changeFrequency: "weekly" },
  { path: "/edukacije/", priority: 0.5, changeFrequency: "monthly" },
  { path: "/mediji/", priority: 0.5, changeFrequency: "monthly" },
  { path: "/galerija/", priority: 0.4, changeFrequency: "monthly" },
  { path: "/vasi-utisci/", priority: 0.4, changeFrequency: "monthly" },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const procedures: Page[] = (await getProcedures()).map((procedure) => ({
    path: `/procedure/${procedure.slug}/`,
    priority: 0.8,
    changeFrequency: "monthly",
  }));
  return routing.locales.flatMap((locale) =>
    [...PAGES, ...procedures].map((page) => ({
      url: `${SITE_URL}${localizedPath(locale, page.path)}`,
      changeFrequency: page.changeFrequency,
      priority: page.priority,
    })),
  );
}
