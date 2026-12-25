"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/** Na telefonu je grupna slika šira od ekrana i pomera se prstom; kreće od sredine, gde je osnivačica. */
export function TeamPhoto({ alt }: { alt: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current;
    if (element) element.scrollLeft = (element.scrollWidth - element.clientWidth) / 2;
  }, []);

  return (
    <div ref={box} className="ui-scroll relative -mt-[21vw] sm:-mt-[12.4vw]">
      <Image
        src="/photos/lekari-tim.webp"
        alt={alt}
        width={2192}
        height={991}
        sizes="(min-width: 641px) 100vw, 190vw"
        className="block h-auto w-[190vw] max-w-none sm:w-full"
      />
    </div>
  );
}
