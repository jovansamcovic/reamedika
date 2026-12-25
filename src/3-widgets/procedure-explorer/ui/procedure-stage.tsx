import Image from "next/image";
import { useTranslations } from "next-intl";

import type { Procedure } from "@/src/5-entities/procedure";

import type { Tab } from "../model/tabs";
import { BeforeAfter } from "./before-after";
import { isClickable, ProcedureDrawing } from "./drawings";

type Props = { procedure: Procedure; option: number; tab: Tab; onPoint: (index: number) => void };

/** Desna strana: crtež procedure; uz „Ko radi“ fotografija, uz „Rezultat“ pre i posle. */
export function ProcedureStage({ procedure, option, tab, onPoint }: Props) {
  const t = useTranslations("Explorer");
  const { slug, photo, photoFit, before, after } = procedure;
  const showPair = tab === "result" && before && after;
  const showPhoto = !showPair && photo && (tab === "team" || tab === "result");

  return (
    <div className={`relative max-sm:order-first ${showPair || showPhoto ? "bg-stone" : "bg-butter"}`}>
      <div
        className={`relative overflow-hidden sm:sticky sm:top-bar sm:h-[calc(100vh-var(--spacing-bar))] sm:max-h-[900px] sm:min-h-[500px] ${
          showPair || showPhoto ? "h-[116vw]" : "h-[92vw]"
        }`}
      >
        {showPair ? (
          <BeforeAfter before={before} after={after} />
        ) : showPhoto ? (
          <Image
            key={photo.url}
            src={photo.url}
            alt={photo.alt}
            fill
            sizes="(min-width: 641px) 50vw, 100vw"
            className={photoFit === "cover" ? "fade object-cover object-[62%_0]" : "fade object-contain object-bottom pt-[4%]"}
          />
        ) : (
          <>
            <div key={slug} className="fade absolute inset-[6%_8%_9%] flex items-center justify-center max-sm:inset-[4%_6%_10%]">
              <ProcedureDrawing slug={slug} icon={procedure.icon} option={option} onSelect={onPoint} />
            </div>
            {isClickable(slug) && <p className="absolute inset-x-0 bottom-5 text-center text-[14px] max-sm:bottom-2.5">{t("hint")}</p>}
          </>
        )}
      </div>
    </div>
  );
}
