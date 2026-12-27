"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import { useRef, useState } from "react";

import { Arrow } from "@/src/6-shared/ui/arrow";

import type { Doctor } from "../model/types";

type Props = { doctors: Doctor[]; /** Manje lekara, veći portreti. */ large?: boolean };

const ARROW =
  "grid h-12 w-12 place-items-center rounded-[4px] bg-ink text-white transition-colors enabled:hover:bg-berry disabled:bg-mist disabled:text-ash";

/** Koliko lekara stane na telefon bez prevlačenja. */
const FIT = 2;

/**
 * Portreti u jednom redu, na zajedničkoj liniji. Na telefonu se prevlače: sledeći portret viri sa ivice,
 * a ispod su linija napretka i strelice. Klik vodi na biografiju.
 */
export function DoctorRow({ doctors, large = false }: Props) {
  const t = useTranslations("Doctors");
  const list = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);
  const scrolls = doctors.length > FIT;

  const onScroll = () => {
    const { scrollLeft, scrollWidth, clientWidth } = list.current!;
    setProgress(scrollWidth > clientWidth ? Math.min(1, Math.max(0, scrollLeft / (scrollWidth - clientWidth))) : 0);
  };
  const move = (direction: 1 | -1) => list.current?.scrollBy({ left: direction * list.current.clientWidth * 0.8, behavior: "smooth" });

  return (
    <>
      <ul
        ref={list}
        onScroll={scrolls ? onScroll : undefined}
        className={`${scrolls ? "ui-scroll flex snap-x scroll-pl-4 max-md:-mx-4 max-md:px-4" : "grid grid-cols-2"} md:grid md:overflow-visible ${
          large ? "md:grid-cols-[repeat(2,minmax(0,340px))]" : "md:grid-cols-6 md:gap-y-9"
        }`}
      >
        {doctors.map((doctor) => (
          <li key={doctor.name} className={`group relative flex-none snap-start ${scrolls ? "max-md:w-[clamp(132px,40vw,240px)]" : ""}`}>
            <div className="relative aspect-square overflow-hidden border-b border-ink">
              {doctor.photo && (
                <Image
                  src={doctor.photo}
                  alt=""
                  fill
                  sizes={large ? "(min-width: 901px) 340px, 50vw" : "(min-width: 901px) 17vw, 40vw"}
                  className="origin-bottom object-cover object-bottom mix-blend-multiply brightness-105 transition-transform duration-400 group-hover:scale-[1.04]"
                />
              )}
            </div>
            <h3 className="mt-3.5 pr-3.5 text-[16px] leading-tight font-semibold">
              {doctor.profileUrl ? (
                // Link pokriva i portret, pa je i na telefonu lako pogoditi.
                <a href={doctor.profileUrl} target="_blank" rel="noopener" className="no-underline underline-offset-4 group-hover:underline after:absolute after:inset-0">
                  {doctor.name}
                </a>
              ) : (
                doctor.name
              )}
            </h3>
            <p className="mt-1 pr-3.5 text-[15px] leading-[1.35] first-letter:uppercase">{doctor.specialty}</p>
          </li>
        ))}
      </ul>
      {scrolls && (
        <div className="mt-6 flex items-center gap-4 md:hidden">
          <span aria-hidden="true" className="relative h-[3px] flex-1 bg-line">
            <span className="absolute inset-y-0 w-2/5 bg-ink" style={{ left: `${progress * 60}%` }} />
          </span>
          <div className="flex gap-1.5">
            <button type="button" onClick={() => move(-1)} disabled={progress < 0.02} aria-label={t("previous")} className={ARROW}>
              <Arrow back />
            </button>
            <button type="button" onClick={() => move(1)} disabled={progress > 0.98} aria-label={t("next")} className={ARROW}>
              <Arrow />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
