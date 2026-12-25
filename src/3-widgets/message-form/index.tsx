"use client";

import { useTranslations } from "next-intl";
import type { SubmitEvent } from "react";

import { ORG, telHref, whatsappHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

const FIELD = "mt-1.5 w-full rounded-[4px] border border-ink bg-white px-4 text-[17px]";

/** Pitanje lekaru ili utisak. Poruka ide kroz WhatsApp, pa sajt ne čuva zdravstvene podatke. */
export function MessageForm({ kind }: { kind: "question" | "review" }) {
  const t = useTranslations("Message");

  const send = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const values = { name: String(data.get("name")).trim(), message: String(data.get("message")).trim() };
    const text = kind === "question" ? t("questionMessage", values) : t("reviewMessage", { ...values, rating: String(data.get("rating")) });
    window.open(`${whatsappHref}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };

  return (
    <section aria-labelledby={`${kind}-naslov`} className="grid gap-x-10 gap-y-7 bg-butter px-4 py-[clamp(48px,7vw,96px)] md:grid-cols-2 md:px-6">
      <div>
        <h2 id={`${kind}-naslov`} className="ui-title text-[clamp(32px,4.4vw,64px)]">
          {t(`${kind}Title`)}
        </h2>
        <p className="mt-4 max-w-[26em] text-[18px]">{t(`${kind}Text`)}</p>
      </div>
      <form onSubmit={send} className="flex max-w-[620px] flex-col gap-4">
        <label>
          {t("name")}
          <input name="name" required autoComplete="name" maxLength={80} pattern=".*\S.*" className={`${FIELD} h-[52px]`} />
        </label>
        {kind === "review" && (
          <label>
            {t("rating")}
            <select name="rating" defaultValue="5" className={`${FIELD} h-[52px]`}>
              {[5, 4, 3, 2, 1].map((value) => (
                <option key={value} value={value}>
                  {t("ratingValue", { value })}
                </option>
              ))}
            </select>
          </label>
        )}
        <label>
          {t(kind)}
          <textarea name="message" required rows={4} maxLength={1200} className={`${FIELD} py-3`} />
        </label>
        <button type="submit" className={buttonClass("dark", "min-h-[52px] self-start max-sm:w-full")}>
          {t("send")}
        </button>
        <p className="text-[15px]">{t("privacy")}</p>
        <a href={telHref(ORG.phone)} className="ui-link !text-[16px]">
          {t("call", { phone: ORG.phone })}
        </a>
      </form>
    </section>
  );
}
