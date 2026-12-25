import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { NAV, ORG, telHref, whatsappHref } from "@/src/6-shared/config";
import { Icon } from "@/src/6-shared/ui/icon";

import { Menu } from "./menu";

const ITEM = "ui-up inline-flex min-h-11 items-center leading-none no-underline underline-offset-[5px] hover:underline";

export function Header() {
  const t = useTranslations("Header");

  return (
    <header className="bg-white px-3 py-2.5">
      <a href="#sadrzaj" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
        {t("skip")}
      </a>
      <div className="grid h-[50px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center border border-line text-[14px]">
        <nav aria-label={t("nav")} className="flex h-full items-center gap-3.5 pl-3 sm:pl-4 md:gap-5">
          <Menu items={NAV.map(({ key, href }) => ({ href, label: t(key) }))} />
          <Link href="/usluge" className={`${ITEM} max-md:hidden`}>
            {t("services")}
          </Link>
          <Link href="/cenovnik" className={`${ITEM} max-md:hidden`}>
            {t("prices")}
          </Link>
          <Link href="/o-nama" className={`${ITEM} max-lg:hidden`}>
            {t("about")}
          </Link>
        </nav>

        <Link href="/" aria-label={t("homeLink")}>
          <Image src="/brand/rea-medika.png" alt="" width={90} height={36} loading="eager" className="block h-auto w-[78px] sm:w-[90px]" />
        </Link>

        <nav aria-label={t("contact")} className="flex h-full items-center justify-end">
          <a href={whatsappHref} target="_blank" rel="noopener" className={`${ITEM} max-md:hidden`}>
            WhatsApp
          </a>
          <a
            href={telHref(ORG.phone)}
            className="ui-up mx-2.5 inline-flex min-h-8 items-center rounded-[4px] border border-ink px-3.5 leading-none no-underline transition-colors hover:bg-ink hover:text-white sm:mr-3.5 sm:ml-5"
          >
            {t("book")}
          </a>
          <a href={telHref(ORG.phone)} aria-label={t("call")} className="flex h-full w-[50px] items-center max-sm:hidden justify-center border-l border-line hover:bg-mist">
            <Icon name="telefon" size={22} strokeWidth={2.2} />
          </a>
        </nav>
      </div>
    </header>
  );
}
