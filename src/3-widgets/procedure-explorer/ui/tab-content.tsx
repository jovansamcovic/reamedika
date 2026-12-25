import { useTranslations } from "next-intl";

import { Link } from "@/src/i18n/navigation";
import type { Procedure } from "@/src/5-entities/procedure";
import { Icon } from "@/src/6-shared/ui/icon";

import type { Tab } from "../model/tabs";
import { PriceOptions } from "./price-options";

type CardProps = { icon?: string; title: string; text?: string };

function InfoCard({ icon, title, text }: CardProps) {
  return (
    <div className="ui-card">
      {icon && (
        <span className="flex h-11 w-11 flex-none items-center justify-center rounded-[4px] bg-mist">
          <Icon name={icon} size={28} strokeWidth={1.9} />
        </span>
      )}
      <p className="min-w-0 flex-1 leading-tight font-semibold">
        {title}
        {text && <span className="mt-0.5 block text-[15px] leading-[1.4] font-normal text-ash">{text}</span>}
      </p>
    </div>
  );
}

type Props = { procedure: Procedure; tab: Tab; option: number; onOption: (index: number) => void };

export function TabContent({ procedure, tab, option, onOption }: Props) {
  const t = useTranslations("Explorer");

  switch (tab) {
    case "prices":
      return <PriceOptions options={procedure.options} selected={option} onSelect={onOption} />;
    case "facts":
      return (
        <div className="grid gap-2 md:grid-cols-2">
          {procedure.facts.map((fact) => (
            <InfoCard key={fact.label} icon={fact.icon} title={fact.value} text={fact.label} />
          ))}
        </div>
      );
    case "steps":
      return procedure.steps.map((step, index) => (
        <InfoCard key={step.title} icon={step.icon} title={`${index + 1}. ${step.title}`} text={step.text} />
      ));
    case "team":
      return (
        <>
          <p className="ui-card !p-[18px]">{procedure.performedText}</p>
          <Link href="/o-nama#tim" className="ui-link">
            {t("meetDoctors")}
          </Link>
        </>
      );
    case "result":
      return procedure.timeline.map((moment) => <InfoCard key={moment.when} title={moment.when} text={moment.text} />);
    case "faq":
      return procedure.faq.map((item) => <InfoCard key={item.question} title={item.question} text={item.answer} />);
  }
}
