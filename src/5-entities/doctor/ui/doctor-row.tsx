import Image from "next/image";

import type { Doctor } from "../model/types";

type Props = { doctors: Doctor[]; /** Manje lekara, veći portreti. */ large?: boolean };

/** Portreti u jednom redu, na zajedničkoj liniji; na telefonu se prevlače. Klik vodi na biografiju. */
export function DoctorRow({ doctors, large = false }: Props) {
  return (
    <ul
      className={`ui-scroll flex snap-x scroll-pl-4 max-md:-mx-4 max-md:px-4 md:grid md:overflow-visible ${
        large ? "md:grid-cols-[repeat(2,minmax(0,340px))]" : "md:grid-cols-6 md:gap-y-9"
      }`}
    >
      {doctors.map((doctor) => (
        <li key={doctor.name} className="group relative flex-none snap-start max-md:w-[200px]">
          <div className="relative aspect-square overflow-hidden border-b border-ink">
            {doctor.photo && (
              <Image
                src={doctor.photo}
                alt=""
                fill
                sizes={large ? "(min-width: 901px) 340px, 200px" : "(min-width: 901px) 17vw, 200px"}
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
  );
}
