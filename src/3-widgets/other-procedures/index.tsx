import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import { fromPrice, type Procedure } from "@/src/5-entities/procedure";
import { Icon } from "@/src/6-shared/ui/icon";

export function OtherProcedures({ procedures }: { procedures: Procedure[] }) {
  const t = useTranslations("Procedure");
  const common = useTranslations("Common");
  if (procedures.length === 0) return null;

  return (
    <section aria-labelledby="ostale">
      <h2 id="ostale" className="ui-up flex min-h-14 items-center border-b border-line px-3 text-[16px] font-medium">
        {t("others")}
      </h2>
      <ul className="ui-scroll grid snap-x auto-cols-[44vw] grid-flow-col border-b border-line sm:auto-cols-[26vw] lg:auto-cols-fr">
        {procedures.map((procedure) => {
          const price = fromPrice(procedure.options);
          return (
            <li key={procedure.slug} className="snap-start border-r border-line last:border-r-0">
              <Link href={`/procedure/${procedure.slug}`} className="group block pb-3.5 no-underline focus-visible:-outline-offset-2">
                <span className="relative flex aspect-square items-center justify-center bg-mist transition-colors group-hover:bg-butter">
                  <span className="ui-tag">{procedure.concern}</span>
                  <Icon name={procedure.icon} size={88} strokeWidth={1.15} className="h-auto w-[46%]" />
                </span>
                <span className="ui-up block px-3 pt-[11px] text-[15px] leading-tight font-medium underline-offset-4 group-hover:underline">
                  {procedure.shortName}
                </span>
                {price && <span className="block px-3 pt-1 text-[14px] text-ash">{common("from", { price })}</span>}
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
