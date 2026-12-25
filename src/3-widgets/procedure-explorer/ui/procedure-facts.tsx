import { useTranslations } from "next-intl";

import type { Procedure } from "@/src/5-entities/procedure";
import { Icon } from "@/src/6-shared/ui/icon";

/** Tri podatka koja svako prvo pita: koliko traje, ko radi, kada se vidi. */
export function ProcedureFacts({ procedure }: { procedure: Procedure }) {
  const t = useTranslations("Explorer");
  const facts = [
    { icon: "sat", text: procedure.duration },
    { icon: "lice", text: t("performedBy", { who: procedure.performedBy }) },
    { icon: "sjaj", text: procedure.resultSummary },
  ];

  return (
    <ul className="mt-3.5 flex flex-wrap gap-x-[22px] gap-y-1 text-[14px]">
      {facts.map(({ icon, text }) => (
        <li key={icon} className="inline-flex items-center gap-[7px]">
          <Icon name={icon} size={18} strokeWidth={2.4} />
          {text}
        </li>
      ))}
    </ul>
  );
}
