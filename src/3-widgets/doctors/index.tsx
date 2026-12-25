import { useTranslations } from "next-intl";

import type { Doctor } from "@/src/5-entities/doctor";
import { PhotoTile } from "@/src/6-shared/ui/photo-tile";

export function Doctors({ doctors }: { doctors: Doctor[] }) {
  const t = useTranslations("Doctors");

  return (
    <section id="lekari" aria-labelledby="lekari-naslov" className="grid border-b border-line sm:grid-cols-2">
      <PhotoTile src="/photos/lekari.webp" alt={t("imageAlt")} title={t("title")} titleId="lekari-naslov" position="40% 50%" />
      <div className="flex flex-col">
        <p className="max-w-[36em] px-4 pt-[22px] pb-5">{t("text")}</p>
        <ul className="flex flex-1 flex-col">
          {doctors.map((doctor) => (
            <li key={doctor.name} className="flex flex-1 flex-wrap items-center justify-between gap-x-[18px] gap-y-1 border-t border-line px-4 py-[11px]">
              <span className="font-medium">{doctor.name}</span>
              <span className="text-[14px] text-ash">{doctor.specialty}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
