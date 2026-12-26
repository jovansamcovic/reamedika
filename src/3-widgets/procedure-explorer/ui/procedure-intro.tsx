"use client";

import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import type { Procedure } from "@/src/5-entities/procedure";
import { ORG, telHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

import { scrollToPrices } from "../model/scroll-to-prices";
import { PriceOptions } from "./price-options";
import { ProcedureFacts } from "./procedure-facts";
import { PANEL_CLASS } from "./procedure-panel";
import { ProcedureStage } from "./procedure-stage";

/** Vrh stranice procedure: naziv, cene i crtež. Ostalo je na toj stranici otvoreno, bez kartica. */
export function ProcedureIntro({ procedure }: { procedure: Procedure }) {
  const t = useTranslations("Explorer");
  const [option, setOption] = useState(0);
  const prices = useRef<HTMLDivElement>(null);

  const pickPoint = (index: number) => {
    setOption(index);
    scrollToPrices(prices.current);
  };

  return (
    <section className="grid sm:min-h-[calc(100vh-var(--spacing-bar))] sm:grid-cols-2">
      <div className={PANEL_CLASS}>
        <h1 className="ui-title text-[clamp(32px,3.6vw,56px)]">{procedure.name}</h1>
        <p className="mt-2.5 max-w-[36em] text-[17px]">{procedure.lead}</p>
        <ProcedureFacts procedure={procedure} />
        <div ref={prices} className="mt-6 flex scroll-mt-4 flex-col gap-2">
          <PriceOptions options={procedure.options} selected={option} onSelect={setOption} />
        </div>
        <a href={telHref(ORG.phone)} className={buttonClass("dark", "mt-5 max-sm:min-h-[50px] max-sm:w-full")}>
          {t("book")}
        </a>
      </div>
      <ProcedureStage procedure={procedure} option={option} tab="prices" onPoint={pickPoint} />
    </section>
  );
}
