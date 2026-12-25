"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import type { Doctor } from "@/src/5-entities/doctor";

/** Klik na ime pokazuje specijalnost i vodi na biografiju. */
export function DoctorNames({ doctors }: { doctors: Doctor[] }) {
  const t = useTranslations("Doctors");
  const [active, setActive] = useState(0);
  const doctor = doctors[active];

  return (
    <div className="relative flex flex-col items-center gap-3.5 bg-ink px-4 pt-[18px] pb-7 text-center text-white sm:pt-6">
      <p aria-live="polite" className="flex min-h-11 flex-wrap items-center justify-center gap-x-3.5 text-[17px] max-sm:flex-col max-sm:gap-0.5 sm:text-[18px]">
        <span className="font-semibold">{doctor.name}</span>
        <span>{doctor.specialty}</span>
        {doctor.profileUrl && (
          <a href={doctor.profileUrl} target="_blank" rel="noopener" className="ui-link hover:!text-butter">
            {t("profile")}
          </a>
        )}
      </p>
      <div role="group" aria-label={t("choose")} className="flex max-w-[1120px] flex-wrap justify-center gap-x-4 sm:gap-x-[22px]">
        {doctors.map((item, index) => (
          <button
            key={item.name}
            type="button"
            onClick={() => setActive(index)}
            aria-pressed={index === active}
            className="min-h-9 text-[14px] text-[#bdbdbd] underline-offset-[6px] hover:text-white aria-pressed:text-butter aria-pressed:underline"
          >
            {item.name}
          </button>
        ))}
      </div>
    </div>
  );
}
