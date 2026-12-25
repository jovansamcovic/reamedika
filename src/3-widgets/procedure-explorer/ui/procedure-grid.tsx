import Image from "next/image";
import { useTranslations } from "next-intl";

import { fromPrice, type Procedure } from "@/src/5-entities/procedure";
import { Icon } from "@/src/6-shared/ui/icon";

type Props = { procedures: Procedure[]; active: number; onPick: (index: number) => void };

export function ProcedureGrid({ procedures, active, onPick }: Props) {
  const t = useTranslations("Common");

  return (
    // Na širokom ekranu sve procedure staju u red; na užem se red pomera prstom.
    <div className="ui-scroll grid snap-x snap-proximity auto-cols-[44vw] grid-flow-col border-b border-line sm:auto-cols-[26vw] lg:auto-cols-fr">
      {procedures.map((procedure, index) => {
        const price = fromPrice(procedure.options);
        return (
          <button
            key={procedure.slug}
            type="button"
            onClick={() => onPick(index)}
            aria-pressed={index === active}
            className="group flex min-w-0 snap-start flex-col border-r border-line pb-3.5 text-left last:border-r-0 focus-visible:-outline-offset-2"
          >
            <span className="relative flex aspect-[3/4] items-center justify-center overflow-hidden bg-mist transition-colors group-aria-pressed:bg-butter">
              <span className="ui-tag">{procedure.concern}</span>
              <Icon
                name={procedure.icon}
                size={100}
                strokeWidth={1.15}
                className={`h-auto w-[52%] transition-opacity ${procedure.photo ? "group-hover:opacity-0" : ""}`}
              />
              {procedure.photo && (
                <Image
                  src={procedure.photo.url}
                  alt=""
                  fill
                  sizes="(min-width: 1101px) 15vw, (min-width: 641px) 26vw, 44vw"
                  className="translate-y-[6%] object-cover object-top opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
              )}
            </span>
            <span className="ui-up px-3 pt-[11px] text-[15px] leading-tight font-medium underline-offset-4 group-hover:underline">
              {procedure.shortName}
            </span>
            <span className="px-3 pt-1 text-[14px] text-ash">{procedure.duration}</span>
            {price && <span className="px-3 text-[14px] text-ash">{t("from", { price })}</span>}
          </button>
        );
      })}
    </div>
  );
}
