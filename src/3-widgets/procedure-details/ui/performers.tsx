import Image from "next/image";
import { useTranslations } from "next-intl";

import { DoctorRow, isSpecialist, isSurgeon, type Doctor } from "@/src/5-entities/doctor";
import type { Procedure } from "@/src/5-entities/procedure";

const TITLE = "ui-title text-[clamp(34px,4.6vw,68px)] !leading-[0.98]";

/** Ko radi: lekari po imenu i struci, a kod tretmana koje radi tim poliklinike fotografija iz ordinacije. */
export function Performers({ procedure, doctors }: { procedure: Procedure; doctors: Doctor[] }) {
  const t = useTranslations("Procedure");
  const { kind, performedText, photo, photoFit } = procedure;
  const people = kind === "team" ? [] : doctors.filter(kind === "surgery" ? isSurgeon : isSpecialist);

  if (people.length === 0) {
    return (
      <section aria-labelledby="ko-radi" className="grid bg-mist md:grid-cols-2">
        <div className="px-4 py-11 md:px-10 md:py-[clamp(48px,6vw,88px)]">
          <h2 id="ko-radi" className={TITLE}>
            {t("team")}
          </h2>
          <p className="mt-5 max-w-[27em] text-[18px]">{performedText}</p>
        </div>
        {photo && (
          <div className="relative h-[100vw] max-h-[560px] md:h-[560px]">
            <Image
              src={photo.url}
              alt={photo.alt}
              fill
              sizes="(min-width: 901px) 50vw, 100vw"
              className={photoFit === "cover" ? "object-cover object-top" : "object-contain object-bottom pt-6"}
            />
          </div>
        )}
      </section>
    );
  }

  const few = people.length < 3;
  return (
    <section
      aria-labelledby="ko-radi"
      className={`px-4 py-11 md:px-10 md:py-[clamp(48px,6vw,88px)] ${few ? "md:grid md:grid-cols-[38%_minmax(0,1fr)] md:gap-x-6" : ""}`}
    >
      <div className={`mb-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 md:mb-9 ${few ? "md:flex-col md:items-start md:justify-start" : ""}`}>
        <h2 id="ko-radi" className={TITLE}>
          {t(kind === "surgery" ? "surgeons" : "doctors")}
        </h2>
        <p className="max-w-[27em] text-[17px]">{performedText}</p>
      </div>
      <DoctorRow doctors={people} large={few} />
    </section>
  );
}
