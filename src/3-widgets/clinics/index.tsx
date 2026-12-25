"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { clinicLabel, directionsUrl, type Clinic } from "@/src/5-entities/clinic";
import { telHref, whatsappHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

import { ClinicMap } from "./ui/clinic-map";

/** Ordinacije: levo izbor i kontakt, desno mapa. Klik na mapu otvara putanju u Google mapama. */
export function Clinics({ clinics }: { clinics: Clinic[] }) {
  const t = useTranslations("Clinics");
  const [active, setActive] = useState(0);
  const current = clinics[active];
  if (!current) return null;

  /** Sa strane stoji grad; kad je grad već naziv ordinacije, stoji država. */
  const region = (clinic: Clinic) => {
    if (clinicLabel(clinic) !== clinic.city) return clinic.city;
    return clinic.country === "ME" ? t("countries.ME") : t("countries.RS");
  };

  return (
    <section id="ordinacije" aria-labelledby="ordinacije-naslov" className="grid sm:min-h-[min(100vh,820px)] sm:grid-cols-2 md:grid-cols-[minmax(0,42fr)_minmax(0,58fr)]">
      <div className="flex flex-col">
        <div className="flex min-h-14 items-center justify-between gap-4 border-b border-line px-4 py-1.5 md:px-6">
          <h2 id="ordinacije-naslov" className="ui-up text-[16px] font-medium">
            {t("title")}
          </h2>
          <a href={whatsappHref} target="_blank" rel="noopener" className="ui-link">
            {t("whatsapp")}
          </a>
        </div>

        {clinics.map((clinic, index) => {
          const open = index === active;
          return (
            <div key={clinic.name} className={`flex flex-col justify-center border-b border-line last:border-b-0 ${open ? "sm:flex-[2.4]" : "sm:flex-1"}`}>
              <h3>
                <button
                  type="button"
                  onClick={() => setActive(index)}
                  aria-expanded={open}
                  className="flex w-full items-baseline justify-between gap-3.5 px-4 py-4 text-left text-[#757575] transition-colors hover:text-ink focus-visible:-outline-offset-2 aria-expanded:text-ink md:px-6"
                >
                  <span className="ui-title text-[29px] sm:text-[clamp(26px,3vw,46px)]">{clinicLabel(clinic)}</span>
                  <span className="text-[15px]">{region(clinic)}</span>
                </button>
              </h3>
              {open && (
                <div className="rise px-4 pb-5 text-[17px] leading-normal md:px-6">
                  <p>{clinic.address}</p>
                  <p>{clinic.hours}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-[22px] gap-y-1.5">
                    <a
                      href={directionsUrl(clinic)}
                      target="_blank"
                      rel="noopener"
                      aria-label={t("routeTo", { name: clinicLabel(clinic), address: clinic.address })}
                      className={buttonClass("dark", "max-sm:min-h-[50px] max-sm:w-full")}
                    >
                      {t("route")}
                    </a>
                    <a href={telHref(clinic.phone)} className="ui-link !text-[16px]">
                      {clinic.phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <ClinicMap key={current.name} clinic={current} />
    </section>
  );
}
