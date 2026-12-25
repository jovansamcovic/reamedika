import { useTranslations } from "next-intl";

import type { Clinic } from "@/src/5-entities/clinic";
import { telHref, whatsappHref } from "@/src/6-shared/config";
import { PhotoTile } from "@/src/6-shared/ui/photo-tile";

export function Clinics({ clinics }: { clinics: Clinic[] }) {
  const t = useTranslations("Clinics");

  return (
    <section id="ordinacije" aria-labelledby="ordinacije-naslov" className="grid border-b border-line sm:grid-cols-2">
      <div className="flex flex-col max-sm:order-last">
        <p className="max-w-[36em] px-4 pt-[22px] pb-5">
          {t.rich("text", {
            link: (chunks) => (
              <a href={whatsappHref} target="_blank" rel="noopener" className="underline decoration-1 underline-offset-4 hover:text-berry">
                {chunks}
              </a>
            ),
          })}
        </p>
        <ul className="flex flex-1 flex-col">
          {clinics.map((clinic) => (
            <li key={clinic.name} className="flex flex-1 flex-wrap items-center justify-between gap-x-[18px] gap-y-1 border-t border-line px-4 py-[11px]">
              <div>
                <h3 className="font-medium">{clinic.name}</h3>
                <p className="text-[14px] text-ash">
                  {clinic.address}. {clinic.hours}
                </p>
              </div>
              <a href={telHref(clinic.phone)} className="ui-link">
                {clinic.phone}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <PhotoTile src="/photos/ordinacija.webp" alt={t("imageAlt")} title={t("title")} titleId="ordinacije-naslov" position="28% 50%" />
    </section>
  );
}
