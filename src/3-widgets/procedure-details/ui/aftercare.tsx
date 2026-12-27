import { useTranslations } from "next-intl";

import { clinicLabel, type Clinic } from "@/src/5-entities/clinic";
import { isSurgery, type Procedure } from "@/src/5-entities/procedure";
import { telHref } from "@/src/6-shared/config";

/** Rokovi krupno, uputstvo pored. Dok uputstva nema, isto mesto pokazuje kada se vidi rezultat. */
export function Aftercare({ procedure }: { procedure: Procedure }) {
  const t = useTranslations("Procedure");
  const own = procedure.aftercare.length > 0;
  const rows = own ? procedure.aftercare : procedure.timeline;
  if (rows.length === 0) return null;

  return (
    <section aria-labelledby="posle" className="bg-stone px-4 py-11 md:px-10 md:py-[clamp(48px,6vw,88px)]">
      <h2 id="posle" className="ui-title mb-6 text-[clamp(34px,4.6vw,68px)] !leading-[0.98] md:mb-9">
        {t(!own ? "result" : isSurgery(procedure) ? "recovery" : "aftercare")}
      </h2>
      <dl className="border-t border-ink">
        {rows.map(({ when, text }) => (
          <div key={when} className="grid items-baseline gap-x-6 gap-y-2 border-b border-ink pt-4 pb-[18px] md:grid-cols-[38%_minmax(0,1fr)]">
            <dt className={`ui-title !leading-none !tracking-[-0.045em] ${own ? "text-[clamp(32px,4.7vw,70px)]" : "text-[clamp(24px,2.6vw,40px)]"}`}>{when}</dt>
            <dd className="max-w-[34em] text-[18px] leading-[1.4] md:text-[19px]">{text}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** Kada odmah tražiti pomoć, sa brojevima ordinacija. Prikazuje se samo kad je lekar upisao tekst. */
export function Emergency({ text, clinics }: { text: string; clinics: Clinic[] }) {
  const t = useTranslations("Procedure");
  const paragraphs = text.split("\n").filter((line) => line.trim());
  if (paragraphs.length === 0) return null;

  return (
    <section aria-labelledby="zovite" className="grid gap-x-6 gap-y-4 bg-berry px-4 py-9 text-white md:grid-cols-[38%_minmax(0,1fr)] md:p-10">
      <h2 id="zovite" className="ui-title text-[clamp(28px,2.9vw,42px)]">
        {t("emergency")}
      </h2>
      <div className="flex max-w-[38em] flex-col gap-3.5 text-[18px] md:text-[19px]">
        {paragraphs.map((line) => (
          <p key={line}>{line}</p>
        ))}
        <ul className="flex flex-wrap gap-x-7 gap-y-1">
          {clinics.map((clinic) => (
            <li key={clinic.name}>
              {clinicLabel(clinic)}{" "}
              <a href={telHref(clinic.phone)} className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4 hover:text-butter focus-visible:outline-white">
                {clinic.phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
