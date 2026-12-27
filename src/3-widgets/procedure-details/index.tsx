import Image from "next/image";
import { useTranslations } from "next-intl";

import type { Clinic } from "@/src/5-entities/clinic";
import type { Doctor } from "@/src/5-entities/doctor";
import { isSurgery, type Procedure } from "@/src/5-entities/procedure";
import { ButtonLink } from "@/src/6-shared/ui/button";
import { Icon } from "@/src/6-shared/ui/icon";

import { Aftercare, Emergency } from "./ui/aftercare";
import { Performers } from "./ui/performers";
import { Suitability } from "./ui/suitability";

const TITLE = "ui-title text-[clamp(34px,4.6vw,68px)] !leading-[0.98]";
const SECTION = "px-4 py-11 md:px-10 md:py-[clamp(48px,6vw,88px)]";

type Props = { procedure: Procedure; doctors: Doctor[]; clinics: Clinic[]; /** Cena specijalističkog pregleda iz cenovnika. */ examPrice?: string };

/** Sve o proceduri otvoreno na jednoj strani: za čitanje, štampu i pretraživače. */
export function ProcedureDetails({ procedure, doctors, clinics, examPrice }: Props) {
  const t = useTranslations("Procedure");
  const ui = useTranslations("Explorer");
  const { before, after, steps, faq } = procedure;

  return (
    <>
      <Suitability procedure={procedure} />

      {steps.length > 0 && (
        <section aria-labelledby="koraci" className={SECTION}>
          <h2 id="koraci" className={TITLE}>
            {t("steps")}
          </h2>
          <ol className="mt-6 grid gap-x-8 gap-y-7 sm:grid-cols-2 md:mt-9 lg:grid-cols-4">
            {steps.map((step) => (
              <li key={step.title}>
                <Icon name={step.icon} size={46} strokeWidth={1.5} />
                <h3 className="ui-title mt-4 mb-1.5 text-[21px] !tracking-[-0.02em]">{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      )}

      {before && after && (
        <div className="grid grid-cols-2 gap-px">
          {[
            { label: ui("before"), photo: before },
            { label: ui("after"), photo: after },
          ].map((item) => (
            <div key={item.label} className="relative h-[58vw] max-h-[520px] overflow-hidden bg-stone md:h-[440px]">
              <span className="ui-tag !right-auto left-0 !px-3 !py-1.5 !text-[15px]">{item.label}</span>
              <Image src={item.photo.url} alt={item.photo.alt || item.label} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      <Aftercare procedure={procedure} />
      <Emergency text={procedure.emergency} clinics={clinics} />
      <Performers procedure={procedure} doctors={doctors} />

      <section className="flex flex-wrap items-center justify-between gap-x-12 gap-y-6 bg-butter px-4 py-11 md:px-10 md:py-14">
        <div>
          <h2 className="ui-title text-[clamp(30px,3.7vw,54px)]">{t("bookTitle")}</h2>
          <p className="mt-2.5">{examPrice ? t("bookText", { price: examPrice }) : t("bookTextShort")}</p>
        </div>
        <ButtonLink href={isSurgery(procedure) ? "/zakazivanje?za=hirurgija" : "/zakazivanje"} className="max-sm:min-h-[50px] max-sm:w-full">
          {ui("book")}
        </ButtonLink>
      </section>

      {faq.length > 0 && (
        <section aria-labelledby="pitanja" className={`${SECTION} grid gap-x-6 gap-y-5 md:grid-cols-[38%_minmax(0,1fr)]`}>
          <h2 id="pitanja" className={TITLE}>
            {t("faq")}
          </h2>
          <div>
            <dl className="border-t border-ink">
              {faq.map((item) => (
                <div key={item.question} className="border-b border-ink py-4">
                  <dt className="text-[19px] font-semibold">{item.question}</dt>
                  <dd className="mt-1 max-w-[38em] text-[17px]">{item.answer}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-5 text-[15px] text-ash">{t("disclaimer")}</p>
          </div>
        </section>
      )}
    </>
  );
}
