"use client";

import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

import type { Procedure } from "@/src/5-entities/procedure";

type Props = { procedures: Procedure[]; active: number; onPick: (index: number) => void };

/** Traka sa imenima procedura, uvek pri ruci dok se čita. */
export function ProcedureBar({ procedures, active, onPick }: Props) {
  const t = useTranslations("Explorer");
  const bar = useRef<HTMLDivElement>(null);

  // Na telefonu izabrano ime može biti van ekrana: pomera se samo traka, ne i strana.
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
      className="ui-scroll sticky top-0 z-20 flex h-bar items-stretch gap-5 border-b border-line bg-white px-3 text-[14px] sm:gap-[26px]"
    >
      {procedures.map((procedure, index) => (
        <button
          key={procedure.slug}
          type="button"
          onClick={() => onPick(index)}
          aria-pressed={index === active}
          className="ui-up whitespace-nowrap text-ash transition-shadow hover:text-ink focus-visible:-outline-offset-2 aria-pressed:font-semibold aria-pressed:text-ink aria-pressed:shadow-[inset_0_-3px_0_0_var(--color-ink)]"
        >
          {procedure.shortName}
        </button>
      ))}
    </div>
  );
}
