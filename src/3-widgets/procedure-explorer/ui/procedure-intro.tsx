"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { Link } from "@/src/i18n/navigation";
import type { Procedure } from "@/src/5-entities/procedure";
import { CoverTitle } from "@/src/6-shared/ui/cover-title";
import { Icon } from "@/src/6-shared/ui/icon";

import { scrollToPrices } from "../model/scroll-to-prices";
import { isClickable, ProcedureDrawing } from "./drawings";

/** Naslovna strana procedure, kao korice časopisa: ime preko cele širine, crtež, podaci i cene. */
export function ProcedureIntro({ procedure }: { procedure: Procedure }) {
  const t = useTranslations("Procedure");
  const ui = useTranslations("Explorer");
  const common = useTranslations("Common");
  const [option, setOption] = useState(0);
  const prices = useRef<HTMLDivElement>(null);
  const { slug, name, shortName, options } = procedure;
  // Oko je položeno, lice uspravno.
  const wide = slug === "operacija-kapaka";

  const pickPoint = (index: number) => {
    setOption(index);
    scrollToPrices(prices.current);
  };

  return (
    <section className="overflow-hidden bg-butter">
      <CoverTitle text={shortName} />
      <div
        className={`relative grid gap-6 px-4 pb-7 md:-mt-[1vw] md:items-end md:px-10 md:pb-10 ${
          wide ? "md:grid-cols-[minmax(0,1fr)_minmax(0,660px)_minmax(0,1fr)]" : "md:grid-cols-[minmax(0,1fr)_minmax(0,520px)_minmax(0,1fr)]"
        }`}
      >
        <div className="max-md:order-3 md:max-w-[21em]">
          {name !== shortName && <p className="mb-1.5 text-[20px] font-semibold">{name}</p>}
          <p className="text-[20px] leading-[1.35]">{procedure.lead}</p>
          <ul className="mt-5 flex flex-col gap-3">
            {[
              { icon: "lice", text: t("performedBy", { who: procedure.performedBy }) },
              ...procedure.facts.map((fact) => ({ icon: fact.icon, text: `${fact.label}: ${fact.value}` })),
            ].map(({ icon, text }) => (
              <li key={text} className="flex items-center gap-3 leading-snug">
                <Icon name={icon} size={24} />
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className={`flex items-end justify-center ${wide ? "max-md:mt-3.5 md:h-[470px]" : "mx-[8%] h-[92vw] max-h-[520px] md:mx-0 md:h-[520px]"}`}>
          <ProcedureDrawing slug={slug} icon={procedure.icon} option={option} onSelect={isClickable(slug) ? pickPoint : undefined} />
        </div>

        <div ref={prices} className="scroll-mt-4">
          <div role="group" aria-label={t("choose")} className="border-t border-ink">
            {options.map((item, index) => (
              <button
                key={item.label}
                type="button"
                onClick={() => setOption(index)}
                aria-pressed={index === option}
                className="flex min-h-[52px] w-full items-baseline justify-between gap-3 border-b border-ink py-3 text-left text-[18px] leading-tight transition-[padding,color] duration-200 hover:text-berry aria-pressed:pl-3.5 aria-pressed:font-semibold aria-pressed:shadow-[inset_4px_0_0_var(--color-berry)]"
              >
                <span>{item.label}</span>
                <span className="font-normal whitespace-nowrap tabular-nums">{common("price", { price: item.price })}</span>
              </button>
            ))}
          </div>
          <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-5 text-[15px]">
            <p aria-live="polite">{options[option]?.note}</p>
            <Link href="/cenovnik" className="ui-link !text-[15px]">
              {ui("allPrices")}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
