import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { AUTHOR, ORG, telHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

const LINK = "inline-flex min-h-11 items-center no-underline underline-offset-[5px] hover:underline";

export function Footer() {
  const t = useTranslations("Footer");
  const nav = useTranslations("Header");

  return (
    <footer className="bg-ink px-4 pt-9 pb-5 text-[15px] text-white md:px-6">
      <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-6 max-sm:flex-col max-sm:items-start">
        <Image src="/brand/rea-medika-bela.png" alt="Rea Medika" width={150} height={60} />
        <nav aria-label={t("nav")} className="flex flex-wrap gap-x-6 gap-y-1">
          <Link href="/#procedure" className={LINK}>{nav("procedures")}</Link>
          <Link href="/cenovnik" className={LINK}>{nav("prices")}</Link>
          <Link href="/#lekari" className={LINK}>{nav("doctors")}</Link>
          <Link href="/#ordinacije" className={LINK}>{nav("clinics")}</Link>
        </nav>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
          <a href={telHref(ORG.phone)} className={buttonClass("light", "hover:!bg-berry")}>{t("book")}</a>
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
