import { useTranslations } from "next-intl";

import type { Doctor } from "@/src/5-entities/doctor";

import { DoctorNames } from "./ui/doctor-names";
import { TeamPhoto } from "./ui/team-photo";

/** Tim kao naslovna strana časopisa: naslov iza glava, imena sitno u dnu. */
export function Doctors({ doctors }: { doctors: Doctor[] }) {
  const t = useTranslations("Doctors");
  if (doctors.length === 0) return null;

  return (
    <section id="lekari" aria-labelledby="lekari-naslov" className="relative overflow-hidden bg-stone">
      <div className="flex justify-between gap-5 px-4 pt-[18px] text-[15px]">
        <p>{t("text")}</p>
        <p className="max-sm:hidden">{t("lead", { name: doctors[0].name })}</p>
      </div>
      <h2 id="lekari-naslov" className="ui-masthead mt-[22px] sm:mt-[2.6vw]">
        {t("title")}
      </h2>
      <TeamPhoto alt={t("imageAlt")} />
      <DoctorNames doctors={doctors} />
    </section>
  );
}
