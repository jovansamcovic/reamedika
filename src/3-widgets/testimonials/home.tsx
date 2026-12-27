"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/src/i18n/navigation";
import { TESTIMONIALS } from "@/src/5-entities/testimonial";
import { ButtonLink } from "@/src/6-shared/ui/button";

import { Portrait } from "./ui/portrait";

/** Poznati o nama: na širem ekranu klik na ime menja veliku fotografiju, na telefonu se portreti prevlače. */
export function TestimonialsHome() {
  const t = useTranslations("Testimonials");
  const [active, setActive] = useState(0);
  const person = TESTIMONIALS[active];

  return (
    <section aria-labelledby="poznati-naslov" className="bg-berry text-white md:grid md:grid-cols-[minmax(0,1fr)_min(41.6vw,680px)]">
      <div className="flex items-center justify-between px-4 pt-3.5 pb-3 md:hidden">
        <h2 className="ui-up font-medium">{t("title")}</h2>
        <Link href="/vasi-utisci" className="inline-flex min-h-11 items-center underline underline-offset-[6px]">
          {t("all")}
        </Link>
      </div>
      <ul className="ui-scroll flex snap-x snap-mandatory scroll-pl-4 gap-3 px-4 pb-6 md:hidden">
        {TESTIMONIALS.map((item, index) => (
          <li key={item.name} className="w-[80vw] max-w-[360px] flex-none snap-start">
            <Portrait person={item} index={index} sizes="(max-width: 450px) 80vw, 360px" className="aspect-square text-ink" />
            <h3 className="ui-title mt-4 text-[27px] text-butter">{item.name}</h3>
            <p className="mt-1 text-[15px]">{item.role}</p>
            <p className="mt-2.5 text-[17px] leading-[1.4]">{item.summary}</p>
          </li>
        ))}
      </ul>

      <div className="flex flex-col justify-between gap-8 px-6 py-8 max-md:hidden lg:px-10">
        <div>
          <h2 id="poznati-naslov" className="ui-up text-[16px] font-medium">
            {t("title")}
          </h2>
          <div role="group" aria-label={t("choose")} className="mt-4 flex flex-col items-start">
            {TESTIMONIALS.map((item, index) => (
              <button
                key={item.name}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                className="ui-title min-h-[clamp(48px,4.7vw,72px)] text-left text-[clamp(27px,3.15vw,52px)] whitespace-nowrap text-white/75 transition-colors hover:text-white focus-visible:outline-white aria-pressed:text-butter"
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>
        <ButtonLink href="/vasi-utisci" variant="light" className="self-start">
          {t("all")}
        </ButtonLink>
      </div>
      <div key={person.name} className="fade max-md:hidden">
        <Portrait person={person} index={active} sizes="(min-width: 1640px) 680px, 42vw" className="aspect-square text-ink" />
        {/* Najduži utisak određuje visinu, da se sekcija ne pomera pri izboru. */}
        <div aria-live="polite" className="min-h-[226px] px-6 pt-6 pb-8">
          <p className="text-[19px] leading-[1.35] lg:text-[21px]">{person.summary}</p>
          <p className="mt-3">
            {person.name}, {person.role}
          </p>
        </div>
      </div>
    </section>
  );
}
