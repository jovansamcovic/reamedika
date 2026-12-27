import Image from "next/image";
import { useTranslations } from "next-intl";

import { buttonClass } from "@/src/6-shared/ui/button";

/** Visina ostavlja mesto za traku sa porukama i izbor procedura, da se izbor vidi čim se sajt otvori. */
export function Hero() {
  const t = useTranslations("Hero");

  return (
    <section className="relative grid h-[min(138vw,calc(100vh-210px))] min-h-[420px] grid-cols-2 overflow-hidden bg-ink sm:h-[calc(100vh-210px)] sm:max-h-[900px] sm:min-h-[400px]">
      <div className="relative">
        <Image
          src="/photos/naslovna-lice.webp"
          alt={t("faceAlt")}
          fill
          loading="eager"
          fetchPriority="high"
          sizes="50vw"
          className="object-cover object-[44%_0] short:object-[44%_78%]"
        />
      </div>
      <div className="relative">
        <Image
          src="/photos/naslovna-tretman.webp"
          alt={t("treatmentAlt")}
          fill
          loading="eager"
          sizes="50vw"
          className="object-cover object-[78%_40%] sm:object-[70%_42%] short:object-[70%_58%]"
        />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 top-[45%] bottom-0 bg-linear-to-b from-transparent to-[rgb(12_8_4/0.72)]" />
      <div className="absolute inset-x-5 bottom-[22px] flex flex-col items-center gap-[9px] text-center text-white sm:bottom-[clamp(20px,5vh,56px)] sm:gap-3 short:bottom-[18px] short:gap-2">
        <h1 className="ui-title text-[30px] sm:text-[clamp(28px,min(3.7vw,6.4vh),58px)]">{t("title")}</h1>
        <p className="text-[clamp(16px,1.3vw,19px)]">{t("text")}</p>
        <a href="#procedure" className={buttonClass("light")}>
          {t("cta")}
        </a>
      </div>
    </section>
  );
}
