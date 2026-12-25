"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { TESTIMONIALS } from "@/src/5-entities/testimonial";
import { ButtonLink } from "@/src/6-shared/ui/button";

/** Imena velikim slovima; klik na ime pokazuje utisak. */
export function TestimonialsHome() {
  const t = useTranslations("Testimonials");
  const [active, setActive] = useState(0);
  const person = TESTIMONIALS[active];

  return (
    <section aria-labelledby="poznati-naslov" className="grid bg-berry text-white md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
      <div className="px-4 pt-6 pb-4 md:px-6 md:pb-10">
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
              className="ui-title min-h-11 text-left text-[clamp(25px,4vw,56px)] text-white/70 transition-colors hover:text-white focus-visible:outline-white aria-pressed:text-butter"
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
      <div className="flex min-h-[290px] flex-col justify-end gap-5 px-4 pt-4 pb-8 md:px-10 md:pb-10">
        <div key={person.name} aria-live="polite" className="rise">
          <p className="text-[20px] leading-snug sm:text-[24px]">{person.summary}</p>
          <p className="mt-3">
            {person.name}, {person.role}
          </p>
        </div>
        <ButtonLink href="/vasi-utisci" variant="light" className="self-start">
          {t("all")}
        </ButtonLink>
      </div>
    </section>
  );
}
