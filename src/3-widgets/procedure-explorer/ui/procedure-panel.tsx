import { useTranslations } from "next-intl";
import type { Ref } from "react";

import type { Procedure } from "@/src/5-entities/procedure";
import { Arrow } from "@/src/6-shared/ui/arrow";
import { ButtonLink } from "@/src/6-shared/ui/button";

import { TABS, type Tab } from "../model/tabs";
import { ProcedureFacts } from "./procedure-facts";
import { TabContent } from "./tab-content";

const PANEL_CLASS =
  "min-w-0 bg-mist px-4 pt-[26px] pb-8 sm:px-[clamp(18px,4.2vw,60px)] sm:pt-[clamp(24px,5vh,52px)] short:pt-5";

type Props = {
  procedure: Procedure;
  option: number;
  tab: Tab;
  detailsRef: Ref<HTMLDivElement>;
  nextName: string;
  onOption: (index: number) => void;
  onTab: (tab: Tab) => void;
  onNext: () => void;
};

export function ProcedurePanel({ procedure, option, tab, detailsRef, nextName, onOption, onTab, onNext }: Props) {
  const t = useTranslations("Explorer");

  return (
    <div className={PANEL_CLASS}>
      <h2 className="ui-title text-[clamp(30px,3.1vw,48px)]">{procedure.name}</h2>
      <p className="mt-2.5 max-w-[36em]">{procedure.lead}</p>
      <ProcedureFacts procedure={procedure} />

      <div ref={detailsRef} role="group" aria-label={t("info")} className="mt-5 scroll-mt-[calc(var(--spacing-bar)+12px)] mb-3 grid grid-cols-2 gap-1.5 md:grid-cols-3 short:mt-3 short:mb-2.5">
        {TABS.map((name) => (
          <button
            key={name}
            type="button"
            onClick={() => onTab(name)}
            aria-pressed={name === tab}
            className="ui-up min-h-10 rounded-[4px] bg-white px-1.5 text-[14px] leading-tight transition-colors hover:bg-butter aria-pressed:bg-ink aria-pressed:text-white"
          >
            {t(`tabs.${name}`)}
          </button>
        ))}
      </div>

      <div key={`${procedure.slug}-${tab}`} className="rise flex flex-col gap-2 short:gap-1.5">
        <TabContent procedure={procedure} tab={tab} option={option} onOption={onOption} />
      </div>

      <div className="mt-[18px] flex flex-wrap items-center gap-x-3 gap-y-2 short:mt-2.5">
        <ButtonLink href="/zakazivanje" className="max-sm:min-h-[50px] max-sm:w-full">
          {t("book")}
        </ButtonLink>
        <ButtonLink href={`/procedure/${procedure.slug}`} variant="outline" className="gap-2.5 max-sm:min-h-[50px] max-sm:w-full">
          {t("more")}
          <Arrow />
        </ButtonLink>
        <button type="button" onClick={onNext} className="ui-link sm:ml-2">
          {t("next", { name: nextName })}
        </button>
      </div>
    </div>
  );
}
