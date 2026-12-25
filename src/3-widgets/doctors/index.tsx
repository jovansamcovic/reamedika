import Image from "next/image";
import { useTranslations } from "next-intl";

import type { Doctor } from "@/src/5-entities/doctor";

/** Portreti lekara; klik vodi na biografiju. */
export function Doctors({ doctors, title }: { doctors: Doctor[]; title: string }) {
  const t = useTranslations("Doctors");
  if (doctors.length === 0) return null;

  return (
    <section id="tim" aria-labelledby="tim-naslov" className="border-t border-line">
      <h2 id="tim-naslov" className="ui-title px-4 pt-[clamp(40px,6vw,84px)] pb-7 text-[clamp(32px,4.4vw,64px)] md:px-6">
        {title}
      </h2>
      <ul className="grid grid-cols-2 gap-px overflow-hidden border-y border-line sm:grid-cols-3 lg:grid-cols-5">
        {doctors.map((doctor) => (
          <li key={doctor.name} className="group relative flex flex-col shadow-[0_0_0_1px_var(--color-line)]">
            <div className="relative aspect-square bg-stone transition-colors duration-300 group-hover:bg-butter">
              {doctor.photo && (
                <Image src={doctor.photo} alt="" fill sizes="(min-width: 1101px) 20vw, (min-width: 641px) 33vw, 50vw" className="object-cover object-bottom mix-blend-multiply" />
              )}
            </div>
            <div className="flex flex-1 flex-col px-3 pt-3 pb-2 sm:px-4">
              <h3 className="text-[16px] leading-snug font-semibold sm:text-[17px]">{doctor.name}</h3>
              <p className="mt-1 text-[14px] text-ash sm:text-[15px]">{doctor.specialty}</p>
              {doctor.profileUrl && (
                // Link pokriva celu karticu, pa je i na telefonu lako pogoditi.
                <a href={doctor.profileUrl} target="_blank" rel="noopener" aria-label={`${t("profile")}: ${doctor.name}`} className="ui-link mt-auto after:absolute after:inset-0">
                  {t("profile")}
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
