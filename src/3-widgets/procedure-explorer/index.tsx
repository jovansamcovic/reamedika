"use client";

import { useTranslations } from "next-intl";

import type { Procedure } from "@/src/5-entities/procedure";
import { ButtonLink } from "@/src/6-shared/ui/button";

import { useExplorer } from "./model/use-explorer";
import { ProcedureBar } from "./ui/procedure-bar";
import { ProcedureGrid } from "./ui/procedure-grid";
import { ProcedurePanel } from "./ui/procedure-panel";
import { ProcedureStage } from "./ui/procedure-stage";

/** Izbor procedure i sve o njoj u jednom ekranu: levo podaci na klik, desno crtež ili fotografija. */
export function ProcedureExplorer({ procedures }: { procedures: Procedure[] }) {
  const t = useTranslations("Explorer");
  const explorer = useExplorer(procedures.length);
  const procedure = procedures[explorer.active];
  if (!procedure) return null;

  return (
    <>
      <section id="procedure" aria-labelledby="procedure-naslov">
        <div className="flex min-h-14 items-center justify-between gap-4 border-b border-line px-3 py-1.5">
          <h2 id="procedure-naslov" className="ui-up text-[16px] font-medium">
            {t("title")}
          </h2>
          <ButtonLink href="/cenovnik" variant="mist" className="max-sm:px-4">
            {t("allPrices")}
          </ButtonLink>
        </div>
        <ProcedureGrid procedures={procedures} active={explorer.active} onPick={explorer.pickProcedure} />
      </section>

      <div id="izbor" className="relative">
        <ProcedureBar procedures={procedures} active={explorer.active} onPick={explorer.pickProcedure} />
        <section aria-label={procedure.name} className="grid sm:min-h-[calc(100vh-var(--spacing-bar))] sm:grid-cols-2">
          <ProcedurePanel
            procedure={procedure}
            option={explorer.option}
            tab={explorer.tab}
            nextName={procedures[explorer.next].shortName}
            onOption={explorer.setOption}
            onTab={explorer.setTab}
            onNext={() => explorer.pickProcedure(explorer.next)}
          />
          <ProcedureStage procedure={procedure} option={explorer.option} tab={explorer.tab} onPoint={explorer.pickPoint} />
        </section>
      </div>
    </>
  );
}

export { ProcedureIntro } from "./ui/procedure-intro";
