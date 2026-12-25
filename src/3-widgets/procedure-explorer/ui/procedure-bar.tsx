"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import type { Procedure } from "@/src/5-entities/procedure";
import { Icon } from "@/src/6-shared/ui/icon";

type Props = { procedures: Procedure[]; active: number; onPick: (index: number) => void };

/** Izbor procedure: ikonica, naziv i šta rešava. Traka ostaje pri ruci dok se čita. */
export function ProcedureBar({ procedures, active, onPick }: Props) {
  const t = useTranslations("Explorer");
  const bar = useRef<HTMLDivElement>(null);

  // Na telefonu izabrana procedura može biti van ekrana: pomera se samo traka, ne i strana.
  useEffect(() => {
    const container = bar.current;
    const button = container?.children[active] as HTMLElement | undefined;
    if (container && button) container.scrollTo({ left: button.offsetLeft - 12, behavior: "smooth" });
  }, [active]);

  return (
    <div
      ref={bar}
      role="group"
      aria-label={t("choose")}
      className="ui-scroll sticky top-0 z-20 grid h-bar auto-cols-[108px] grid-flow-col border-b border-line bg-white sm:auto-cols-[minmax(108px,1fr)]"
    >
      {procedures.map((procedure, index) => (
        <button
          key={procedure.slug}
          type="button"
          onClick={() => onPick(index)}
          aria-pressed={index === active}
          className="group flex min-w-0 flex-col items-center justify-center gap-[5px] border-r border-line px-1 text-center text-[14px] leading-tight transition-colors last:border-r-0 hover:bg-mist focus-visible:-outline-offset-2 aria-pressed:bg-butter xl:flex-row xl:gap-3 xl:px-2.5 xl:text-left"
        >
          <Icon name={procedure.icon} size={34} strokeWidth={1.7} />
          <span>
            <span className="ui-up block font-medium whitespace-nowrap max-md:[font-stretch:88%]">{procedure.shortName}</span>
            <span className="block whitespace-nowrap text-ash group-aria-pressed:text-ink max-xl:hidden">{procedure.concern}</span>
          </span>
        </button>
      ))}
    </div>
  );
}
