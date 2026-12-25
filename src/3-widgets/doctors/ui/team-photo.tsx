"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * Na telefonu je grupna slika šira od ekrana. Dok se strana skroluje nadole, slika klizi udesno,
 * pa korisnik prođe kroz sve lekare: levi kraj se vidi kad cela slika uđe u ekran, a desni kad
 * dođe do vrha. Ko je sam pomeri prstom u stranu, preuzima je i ona se više ne pomera sama.
 */
export function TeamPhoto({ alt }: { alt: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let last = element.scrollLeft;

    const follow = () => {
      frame = 0;
      const hidden = element.scrollWidth - element.clientWidth;
      if (hidden <= 0) return; // Na širem ekranu cela slika stane.

      const { top, height } = element.getBoundingClientRect();
      const travel = window.innerHeight - height;
      const progress = travel > 0 ? 1 - top / travel : 0;
      element.scrollLeft = hidden * Math.min(1, Math.max(0, progress));
      last = element.scrollLeft;
    };
    const onPageScroll = () => {
      frame ||= requestAnimationFrame(follow);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onPageScroll);
      window.removeEventListener("resize", onPageScroll);
      element.removeEventListener("scroll", onSwipe);
    };
    // Pomeraj koji nije naš znači da je korisnik prevukao sliku.
    const onSwipe = () => {
      if (Math.abs(element.scrollLeft - last) > 2) stop();
    };

    follow();
    window.addEventListener("scroll", onPageScroll, { passive: true });
    window.addEventListener("resize", onPageScroll);
    element.addEventListener("scroll", onSwipe, { passive: true });
    return stop;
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
