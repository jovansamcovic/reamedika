import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import type { Procedure } from "@/src/5-entities/procedure";
import { Icon } from "@/src/6-shared/ui/icon";

const TITLE = "ui-title text-[clamp(24px,2.3vw,34px)]";
const CELL = "border-line px-4 py-10 sm:px-[clamp(18px,4.2vw,60px)]";

/** Sve o proceduri otvoreno na jednoj strani: za čitanje, štampu i pretraživače. */
export function ProcedureDetails({ procedure }: { procedure: Procedure }) {
  const t = useTranslations("Procedure");
  const ui = useTranslations("Explorer");
  const { photo, before, after } = procedure;

  return (
    <>
      <section aria-labelledby="koraci" className={`${CELL} border-b`}>
        <h2 id="koraci" className={TITLE}>
          {t("steps")}
        </h2>
        <ol className="mt-7 grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
          {procedure.steps.map((step, index) => (
            <li key={step.title}>
              <Icon name={step.icon} size={44} strokeWidth={1.4} />
              <h3 className="mt-3 font-semibold">
                {index + 1}. {step.title}
              </h3>
              <p className="mt-1 text-ash">{step.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="grid border-b border-line sm:grid-cols-2">
        <section aria-labelledby="trajanje" className={`${CELL} border-b sm:border-r sm:border-b-0`}>
          <h2 id="trajanje" className={TITLE}>
            {t("facts")}
          </h2>
          <dl className="mt-5">
            {procedure.facts.map((fact) => (
              <div key={fact.label} className="flex justify-between gap-6 border-b border-line py-3">
                <dt className="text-ash">{fact.label}</dt>
                <dd className="text-right font-medium">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="rezultat" className={CELL}>
          <h2 id="rezultat" className={TITLE}>
            {t("result")}
          </h2>
          <dl className="mt-5">
            {procedure.timeline.map((moment) => (
              <div key={moment.when} className="border-b border-line py-3">
                <dt className="font-medium">{moment.when}</dt>
                <dd className="text-ash">{moment.text}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      {before && after && (
        <div className="grid grid-cols-2 gap-px border-b border-line">
          {[
            { label: ui("before"), photo: before },
            { label: ui("after"), photo: after },
          ].map((item) => (
            <div key={item.label} className="relative aspect-[4/3] overflow-hidden bg-stone">
              <span className="ui-tag">{item.label}</span>
              <Image src={item.photo.url} alt={item.photo.alt || item.label} fill sizes="50vw" className="object-cover" />
            </div>
          ))}
        </div>
      )}

      <div className="grid border-b border-line sm:grid-cols-2">
        <section aria-labelledby="ko-radi" className="flex flex-col bg-stone">
          <div className={CELL}>
            <h2 id="ko-radi" className={TITLE}>
              {t("team")}
            </h2>
            <p className="mt-4 max-w-[36em]">{procedure.performedText}</p>
            <Link href="/o-nama#tim" className="ui-link mt-2">
              {ui("meetDoctors")}
            </Link>
          </div>
          {photo && (
            <div className="relative min-h-[90vw] flex-1 sm:min-h-[420px]">
              <Image
                src={photo.url}
                alt={photo.alt}
                fill
                sizes="(min-width: 641px) 50vw, 100vw"
                className={procedure.photoFit === "cover" ? "object-cover object-top" : "object-contain object-bottom"}
              />
            </div>
          )}
        </section>
        <section aria-labelledby="pitanja" className={CELL}>
          <h2 id="pitanja" className={TITLE}>
            {t("faq")}
          </h2>
          <dl className="mt-5">
            {procedure.faq.map((item) => (
              <div key={item.question} className="border-b border-line py-4">
                <dt className="font-semibold">{item.question}</dt>
                <dd className="mt-1 text-ash">{item.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-[14px] text-ash">{t("disclaimer")}</p>
        </section>
      </div>
    </>
  );
}
