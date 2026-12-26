"use client";

import type { Procedure } from "@/src/5-entities/procedure";

import { useExplorer } from "./model/use-explorer";
import { ProcedureBar } from "./ui/procedure-bar";
import { ProcedurePanel } from "./ui/procedure-panel";
import { ProcedureStage } from "./ui/procedure-stage";

/** Izbor procedure i sve o njoj u jednom ekranu: levo podaci na klik, desno crtež ili fotografija. */
export function ProcedureExplorer({ procedures }: { procedures: Procedure[] }) {
  const explorer = useExplorer(procedures.length);
  const procedure = procedures[explorer.active];
  if (!procedure) return null;

  return (
    <div id="procedure" className="relative">
      <ProcedureBar procedures={procedures} active={explorer.active} onPick={explorer.pickProcedure} />
      <section aria-label={procedure.name} className="grid sm:min-h-[calc(100vh-var(--spacing-bar))] sm:grid-cols-2">
        <ProcedurePanel
          procedure={procedure}
          option={explorer.option}
          tab={explorer.tab}
          detailsRef={explorer.details}
          nextName={procedures[explorer.next].shortName}
          onOption={explorer.setOption}
          onTab={explorer.setTab}
          onNext={() => explorer.pickProcedure(explorer.next)}
        />
        <ProcedureStage procedure={procedure} option={explorer.option} tab={explorer.tab} onPoint={explorer.pickPoint} />
      </section>
    </div>
  );
}

export { ProcedureIntro } from "./ui/procedure-intro";
