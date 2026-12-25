import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import type { ProcedureOption } from "@/src/5-entities/procedure";

type Props = { options: ProcedureOption[]; selected: number; onSelect: (index: number) => void };

/** Cene po regiji, količini ili protokolu. Izbor menja i crtež pored. */
export function PriceOptions({ options, selected, onSelect }: Props) {
  const t = useTranslations("Explorer");
  const common = useTranslations("Common");

  return (
    <>
      {options.map((option, index) => (
        <button
          key={option.label}
          type="button"
          onClick={() => onSelect(index)}
          aria-pressed={index === selected}
          className="ui-card group transition-shadow aria-pressed:shadow-[inset_0_0_0_1.5px_var(--color-ink)]"
        >
          <span className="min-w-0 flex-1 leading-tight font-semibold">{option.label}</span>
          <span className="text-[15px] whitespace-nowrap text-ash tabular-nums">{common("price", { price: option.price })}</span>
          <span
            aria-hidden="true"
            className="ui-up w-24 flex-none rounded-[4px] bg-mist text-center text-[14px] leading-[34px] transition-colors group-hover:bg-ink group-hover:text-white group-aria-pressed:bg-ink group-aria-pressed:text-white max-md:hidden"
          >
            {index === selected ? t("selected") : t("select")}
          </span>
        </button>
      ))}
      <div className="mt-0.5 flex flex-wrap items-baseline justify-between gap-x-5 text-[14px]">
        <p aria-live="polite" className="text-ash">
          {options[selected]?.note}
        </p>
        <Link href="/cenovnik" className="ui-link !min-h-8">
          {t("allPrices")}
        </Link>
      </div>
    </>
  );
}
