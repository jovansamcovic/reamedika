import { useTranslations } from "next-intl";

import type { PriceGroup } from "@/src/5-entities/price";
import { ORG, telHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

/** Filozofija klinike u jednoj poruci i prvi korak: pregled. Cene se čitaju iz cenovnika, da se ne razilaze. */
export function Reassurance({ prices }: { prices: PriceGroup[] }) {
  const t = useTranslations("Reassurance");
  const priceOf = (label: string) => prices.flatMap((group) => group.items).find((item) => item.label === label)?.price;
  const exam = priceOf("Lekarski pregled");
  const specialist = priceOf("Specijalistički pregled");

  return (
    <section className="flex flex-col items-center gap-5 bg-butter px-6 py-[clamp(56px,10vh,96px)] text-center">
      <h2 className="ui-title text-[clamp(34px,4.4vw,68px)]">{t("title")}</h2>
      <p className="max-w-[40em] text-[17px] leading-normal sm:text-[18px]">{t("text")}</p>
      <p className="-mt-1 max-w-[40em] text-[15px]">
        {exam && (specialist ? t("exams", { price: exam, specialist }) : t("exam", { price: exam }))} {t("consultation")}
      </p>
      <a href={telHref(ORG.phone)} className={buttonClass()}>
        {t("cta")}
      </a>
    </section>
  );
}
