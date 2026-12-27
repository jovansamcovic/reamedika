import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { DoctorRow, isSpecialist, type Doctor } from "@/src/5-entities/doctor";

/** Ko radi, po imenu i struci: specijalisti sa portretom, lekari na specijalizaciji u jednoj rečenici. */
export function DoctorsHome({ doctors }: { doctors: Doctor[] }) {
  const t = useTranslations("Doctors");
  const specialists = doctors.filter(isSpecialist);
  const residents = doctors.filter((doctor) => !isSpecialist(doctor));
  if (specialists.length === 0) return null;

  return (
    <section aria-labelledby="lekari-naslov" className="px-4 py-[clamp(48px,6vw,88px)] md:px-10">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-x-12 gap-y-4 md:mb-9">
        <h2 id="lekari-naslov" className="ui-title max-w-[13em] text-[clamp(34px,4.6vw,68px)] !leading-[0.98]">
          {t("homeTitle")}
        </h2>
        <p className="max-w-[27em] text-[17px]">{t("homeText")}</p>
      </div>
      <DoctorRow doctors={specialists} />
      <div className="mt-7 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-1">
        {residents.length > 0 && (
          <p className="max-w-[56em]">
            {t("residents")}{" "}
            {residents.map((doctor, index) => (
              <span key={doctor.name}>
                {index > 0 && ", "}
                {doctor.profileUrl ? (
                  <a href={doctor.profileUrl} target="_blank" rel="noopener" className="underline underline-offset-4 hover:text-berry">
                    {doctor.name}
                  </a>
                ) : (
                  doctor.name
                )}
              </span>
            ))}
            .
          </p>
        )}
        <Link href="/o-nama#tim" className="ui-link">
          {t("all")}
        </Link>
      </div>
    </section>
  );
}
