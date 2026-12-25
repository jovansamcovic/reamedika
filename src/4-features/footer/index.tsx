import { getTranslations } from "next-intl/server";

import { Link } from "@/src/i18n/navigation";
import { getProcedures } from "@/src/5-entities/procedure/api/procedures";
import { AUTHOR, ORG, telHref, whatsappHref } from "@/src/6-shared/config";

const LINK = "inline-flex min-h-9 items-center text-ink no-underline underline-offset-4 hover:underline";

export async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Header");
  const procedures = await getProcedures();

  return (
    <footer className="px-4 pt-8 pb-6 text-[14px] text-ash">
      <div className="grid gap-8 sm:grid-cols-[2fr_1fr_1fr]">
        <nav aria-label={nav("procedures")}>
          <p className="ui-up mb-2 font-medium text-ink">{nav("procedures")}</p>
          <ul className="grid grid-cols-2 gap-x-6">
            {procedures.map((procedure) => (
              <li key={procedure.slug}>
                <Link href={`/procedure/${procedure.slug}`} className={LINK}>
                  {procedure.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t("nav")}>
          <p className="ui-up mb-2 font-medium text-ink">{t("nav")}</p>
          <ul>
            <li><Link href="/cenovnik" className={LINK}>{nav("prices")}</Link></li>
            <li><Link href="/#lekari" className={LINK}>{nav("doctors")}</Link></li>
            <li><Link href="/#ordinacije" className={LINK}>{nav("clinics")}</Link></li>
          </ul>
        </nav>
        <div>
          <p className="ui-up mb-2 font-medium text-ink">{t("contact")}</p>
          <ul>
            <li><a href={telHref(ORG.phone)} className={LINK}>{ORG.phone}</a></li>
            <li><a href={whatsappHref} target="_blank" rel="noopener" className={LINK}>WhatsApp</a></li>
          </ul>
        </div>
      </div>
      <p className="mt-8 flex flex-wrap justify-between gap-x-8 gap-y-2 border-t border-line pt-5">
        <span>{t("copyright", { year: new Date().getFullYear() })}</span>
        <span>
          {t("madeBy")} {AUTHOR}
        </span>
      </p>
    </footer>
  );
}
