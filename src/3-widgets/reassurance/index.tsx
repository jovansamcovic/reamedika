import { useTranslations } from "next-intl";

import { ORG, telHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

/** Filozofija klinike u jednoj poruci. */
export function Reassurance() {
  const t = useTranslations("Reassurance");

  return (
    <section className="flex flex-col items-center gap-5 bg-butter px-6 py-[clamp(56px,10vh,96px)] text-center">
      <h2 className="ui-title text-[clamp(34px,4.4vw,68px)]">{t("title")}</h2>
      <p className="max-w-[40em] text-[17px] leading-normal sm:text-[18px]">{t("text")}</p>
      <a href={telHref(ORG.phone)} className={buttonClass()}>
        {t("cta")}
      </a>
    </section>
  );
}
