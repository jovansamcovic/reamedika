import { useTranslations } from "next-intl";

import { ButtonLink } from "@/src/6-shared/ui/button";

import { TeamPhoto } from "./team-photo";

const FACTS = ["start", "world", "sesiam", "work"] as const;

/** Vrh stranice O nama: tim kao naslovna strana časopisa, pa priča klinike u četiri kratka dela. */
export function About() {
  const t = useTranslations("About");
  const doctors = useTranslations("Doctors");

  return (
    <>
      <section className="relative overflow-hidden bg-stone">
        <p className="flex justify-between gap-5 px-4 pt-[18px] text-[15px]">
          <span>{t("lead")}</span>
          <span className="whitespace-nowrap">{t("since")}</span>
        </p>
        <h1 className="ui-masthead mt-[22px] !text-[19.8vw] sm:mt-[2.6vw]">{t("title")}</h1>
        <TeamPhoto alt={doctors("imageAlt")} />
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
