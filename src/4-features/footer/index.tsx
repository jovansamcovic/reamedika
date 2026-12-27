import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { AUTHOR, NAV, ORG } from "@/src/6-shared/config";
import { ButtonLink } from "@/src/6-shared/ui/button";

const LINK = "inline-flex min-h-11 items-center no-underline underline-offset-[5px] hover:underline";

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Header");

  return (
    <footer className="bg-ink px-4 pt-9 pb-5 text-[15px] text-white md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 max-sm:flex-col max-sm:items-start">
        <Image src="/brand/rea-medika-bela.png" alt="Rea Medika" width={150} height={60} />
        <nav aria-label={t("nav")} className="flex max-w-[620px] flex-wrap gap-x-6 gap-y-1">
          {NAV.map(({ key, href }) => (
            <Link key={key} href={href} className={LINK}>
              {nav(key)}
            </Link>
          ))}
        </nav>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <ButtonLink href="/zakazivanje" variant="light" className="hover:!bg-berry">
            {t("book")}
          </ButtonLink>
          <a href={ORG.instagram} target="_blank" rel="noopener" className={LINK}>Instagram</a>
          <a href={ORG.facebook} target="_blank" rel="noopener" className={LINK}>Facebook</a>
        </div>
      </div>
      <p className="mt-6 flex flex-wrap justify-between gap-x-8 gap-y-1 border-t border-[#333] pt-4 text-[14px] text-[#bdbdbd]">
        <span>{t("copyright", { year: new Date().getFullYear() })}</span>
        <span>
          {t("madeBy")} {AUTHOR}
        </span>
      </p>
    </footer>
  );
}
