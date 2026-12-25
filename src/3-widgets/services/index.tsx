import { useTranslations } from "next-intl";

import type { Clinic } from "@/src/5-entities/clinic";
import type { PriceGroup } from "@/src/5-entities/price";
import { Icon } from "@/src/6-shared/ui/icon";

type Props = { prices: PriceGroup[]; clinics: Clinic[] };

/** Prvi korak: pregled, konsultacija i kada je otvoreno. Cene se čitaju iz cenovnika, da se ne razilaze. */
export function Services({ prices, clinics }: Props) {
  const t = useTranslations("Services");
  const priceOf = (label: string) => prices.flatMap((group) => group.items).find((item) => item.label === label)?.price;
  const exam = priceOf("Lekarski pregled");
  const specialist = priceOf("Specijalistički pregled");
  const main = clinics[0];

  const items = [
    exam && {
      icon: "pregled",
      title: t("exam"),
      text: specialist ? t("examPrices", { price: exam, specialist }) : t("examPrice", { price: exam }),
    },
    { icon: "dlaka", title: t("consultation"), text: t("consultationPrice") },
    main && { icon: "kontrola", title: main.name, text: main.hours },
  ].filter((item) => !!item);

  return (
    <ul className="grid border-b border-line md:grid-flow-col md:auto-cols-fr">
      {items.map((item) => (
        <li key={item.title} className="flex items-center gap-4 border-line px-4 py-4 not-last:border-b md:py-[26px] md:not-last:border-r md:not-last:border-b-0">
          <Icon name={item.icon} size={34} strokeWidth={1.7} />
          <div>
            <p className="ui-up font-medium">{item.title}</p>
            <p className="text-[15px] text-ash">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
