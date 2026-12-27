import Image from "next/image";

import type { Testimonial } from "@/src/5-entities/testimonial";

const FIGURES = {
  woman: [
    "M96 300C70 250 84 214 82 168C80 108 112 74 151 74C192 74 220 108 218 168C216 214 232 250 206 300",
    "M104 176C104 130 126 122 150 96C174 122 196 130 196 176C196 222 174 252 150 252C126 252 104 222 104 176Z",
    "M132 246V280C130 304 84 306 58 332C44 346 36 372 32 400M168 246V280C170 304 216 306 242 332C256 346 264 372 268 400",
  ],
  man: [
    "M100 172C94 116 112 78 154 78C194 78 208 116 200 172",
    "M101 166C104 132 118 128 128 116C148 126 178 122 190 116C196 130 198 148 199 166C202 224 178 256 150 256C122 256 98 224 101 166Z",
    "M126 246V284C122 304 70 310 42 330C24 344 18 372 14 400M174 246V284C178 304 230 310 258 330C276 344 282 372 286 400",
  ],
};

const TINTS = ["bg-stone", "bg-butter", "bg-blush", "bg-honey"];

type Props = { person: Testimonial; index: number; sizes: string; className?: string };

/** Fotografija osobe; dok je nema, crtana silueta. Roditelj određuje veličinu. */
export function Portrait({ person, index, sizes, className = "" }: Props) {
  return (
    <div className={`relative overflow-hidden ${TINTS[index % TINTS.length]} ${className}`}>
      {person.photo ? (
        <Image src={person.photo} alt={person.name} fill sizes={sizes} className="object-cover object-top" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 300 400" preserveAspectRatio="xMidYMax meet" className="absolute inset-0 h-full w-full" fill="none" stroke="currentColor" strokeOpacity=".34" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          {FIGURES[person.figure].map((d) => (
            <path key={d} d={d} />
          ))}
        </svg>
      )}
    </div>
  );
}
