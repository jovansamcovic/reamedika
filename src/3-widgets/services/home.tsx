import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { SERVICE_GROUPS } from "@/src/5-entities/service";

/** Početna: sve što klinika radi u četiri reda, bez nabrajanja. */
export function ServicesHome() {
  const t = useTranslations("Services");

  return (
    <section aria-labelledby="usluge-naslov" className="border-t border-line">
      <h2 id="usluge-naslov" className="ui-up flex min-h-14 items-center px-4 text-[16px] font-medium md:px-6">
        {t("homeTitle")}
      </h2>
      <ul>
        {SERVICE_GROUPS.map((group) => (
          <li key={group.id}>
            <Link
              href={`/usluge#${group.id}`}
              className="flex items-baseline justify-between gap-5 border-t border-line px-4 py-[clamp(12px,1.6vw,22px)] no-underline transition-colors hover:bg-butter focus-visible:-outline-offset-2 md:px-6"
            >
              <span className="ui-title text-[clamp(26px,5.2vw,72px)]">{group.title}</span>
              <span className="text-[15px] whitespace-nowrap text-ash">{t("count", { count: group.items.length })}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
