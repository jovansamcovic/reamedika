"use client";

import { useTranslations } from "next-intl";

import { ButtonLink, buttonClass } from "@/src/6-shared/ui/button";

/** Greška na stranici (npr. baza trenutno nedostupna): poruka i ponovni pokušaj umesto prazne strane. */
export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  const t = useTranslations("Error");

  return (
    <section className="flex flex-col items-center gap-5 bg-mist px-6 py-[clamp(72px,16vh,160px)] text-center">
      <h1 className="ui-title text-[clamp(28px,3.6vw,48px)]">{t("title")}</h1>
      <p className="text-[18px]">{t("text")}</p>
      <div className="flex flex-wrap justify-center gap-3">
        <button type="button" onClick={reset} className={buttonClass()}>
          {t("retry")}
        </button>
        <ButtonLink href="/" variant="light">
          {t("home")}
        </ButtonLink>
      </div>
    </section>
  );
}
