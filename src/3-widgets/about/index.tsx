import Image from "next/image";
import { useTranslations } from "next-intl";

import { ButtonLink } from "@/src/6-shared/ui/button";

const FACTS = ["start", "world", "sesiam", "work"] as const;

/** Vrh stranice O nama: tim kao naslovna strana časopisa, pa priča klinike u četiri kratka dela. */
export function About() {
  const t = useTranslations("About");
  const doctors = useTranslations("Doctors");

  return (
    <>
      <section>
        <p className="flex justify-between gap-5 px-4 pt-1.5 pb-3 text-[15px] md:px-6">
          <span>{t("lead")}</span>
          <span className="whitespace-nowrap">{t("since")}</span>
        </p>
        {/* Cela fotografija u tri sloja: pozadina, naslov, pa isečeni lekari, da naslov stoji iza glava. */}
        <div className="relative overflow-hidden">
          <Image src="/photos/lekari-pozadina.webp" alt={doctors("imageAlt")} width={2192} height={1228} loading="eager" fetchPriority="high" sizes="100vw" className="block h-auto w-full" />
          <h1 className="ui-masthead absolute inset-x-0 top-[2.6vw] !text-[19.8vw]">{t("title")}</h1>
          <Image src="/photos/lekari-napred.webp" alt="" width={2192} height={680} loading="eager" sizes="100vw" className="pointer-events-none absolute inset-x-0 top-0 h-auto w-full" />
        </div>
      </section>

      <section className="px-4 py-[clamp(48px,8vw,112px)] md:px-6">
        <p className="max-w-[24em] text-[clamp(23px,3.1vw,44px)] leading-[1.22] tracking-[-0.015em]">{t("statement")}</p>
        <dl className="mt-[clamp(40px,6vw,80px)] grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
          {FACTS.map((key) => (
            <div key={key} className="border-t-2 border-ink pt-4">
              <dt className="ui-title text-[24px]">{t(`facts.${key}.title`)}</dt>
              <dd className="mt-3 text-[16px] leading-normal">{t(`facts.${key}.text`)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink href="/usluge">{t("services")}</ButtonLink>
          <ButtonLink href="/galerija" variant="mist">
            {t("gallery")}
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
