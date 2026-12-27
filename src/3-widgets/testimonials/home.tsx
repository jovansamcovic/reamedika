"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/src/i18n/navigation";
import { TESTIMONIALS } from "@/src/5-entities/testimonial";

import { Portrait } from "./ui/portrait";

const PEOPLE = TESTIMONIALS.filter(({ theme }) => theme);

/** Prvo stav, pa osoba: klik na misao menja utisak i fotografiju. */
export function TestimonialsHome() {
  const t = useTranslations("Testimonials");
  const [active, setActive] = useState(0);
  const person = PEOPLE[active];
  if (!person) return null;

  return (
    <section aria-label={t("pageTitle")} className="grid bg-berry text-white sm:grid-cols-[minmax(0,1fr)_38%] md:min-h-[620px]">
      <div className="flex flex-col justify-between gap-7 px-4 pt-10 pb-8 md:gap-10 md:px-10 md:py-[clamp(40px,5vw,72px)]">
        <div role="group" aria-label={t("choose")} className="flex flex-col items-start">
          {PEOPLE.map((item, index) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setActive(index)}
              aria-pressed={index === active}
              className="ui-title min-h-11 text-left text-[clamp(27px,4.3vw,64px)] !leading-[1.14] text-white/75 transition-colors hover:text-white focus-visible:outline-white aria-pressed:text-butter"
            >
              {item.theme}
            </button>
          ))}
        </div>
        <div>
          {/* Svi utisci dele isto polje, pa najduži određuje visinu i sekcija miruje pri izboru. */}
          <div aria-live="polite" className="grid max-w-[34em] text-[18px] leading-[1.45] md:text-[20px]">
            {PEOPLE.map((item, index) => (
              <div key={item.name} className={`col-start-1 row-start-1 ${index === active ? "fade" : "invisible"}`}>
                <p>{item.summary}</p>
                <p className="mt-3 text-[16px]">
                  <b className="font-semibold">{item.name}</b>, {item.role}
                </p>
              </div>
            ))}
          </div>
          <Link href="/vasi-utisci" className="ui-link mt-3 !text-[16px] hover:!text-butter focus-visible:outline-white">
            {t("all")}
          </Link>
        </div>
      </div>
      <Portrait
        key={person.name}
        person={person}
        index={active}
        sizes="(min-width: 641px) 38vw, 100vw"
        className="fade h-full min-h-0 text-ink max-sm:aspect-square"
      />
    </section>
  );
}
