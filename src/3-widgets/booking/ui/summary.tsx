import { useTranslations } from "next-intl";

import { clinicLabel, type Clinic } from "@/src/5-entities/clinic";
import { telHref, whatsappHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

import type { Day, Part, Topic } from "../model/options";

export type ExamPrices = { exam?: string; specialist?: string; preoperative?: string };

type Props = { topic: Topic; clinic: Clinic; day: Day; part: Part; prices: ExamPrices };

/** Šta je izabrano, koliko košta i šta sledi. Hirurgija i Crna Gora idu preko telefona, ostalo preko WhatsApp-a. */
export function Summary({ topic, clinic, day, part, prices }: Props) {
  const t = useTranslations("Booking");
  const label = clinicLabel(clinic);
  const abroad = clinic.country !== "RS";
  const surgery = topic === "surgery";
  /** Razgovor o hirurgiji u ordinaciji gde hirurg ne pregleda. */
  const talk = surgery && clinic.surgery === "talk";
  const kind = talk ? "talk" : topic;
  const byPhone = surgery || abroad;

  const { exam, specialist, preoperative } = prices;
  const price = abroad
    ? t("price.phone")
    : talk
      ? [t("price.talk"), specialist && t("price.surgeon", { specialist })].filter(Boolean).join(" ")
      : surgery
        ? [specialist && t("price.specialist", { specialist }), preoperative && t("price.preoperative", { preoperative })].filter(Boolean).join(" ")
        : topic === "body"
          ? [t("price.hairRemoval"), exam && t("price.other", { exam })].filter(Boolean).join(" ")
          : [exam && t("price.exam", { exam }), specialist && t("price.specialist", { specialist })].filter(Boolean).join(" ");

  const when = `${t(`days.${day}`)}, ${t(`parts.${part}`).toLowerCase()}`;
  const message = t("message", { what: t(`topics.${kind}.exam`).toLowerCase(), clinic: label, when: when.toLowerCase() });
  const whatsapp = { href: `${whatsappHref}?text=${encodeURIComponent(message)}`, target: "_blank", rel: "noopener" };
  const phone = { href: telHref(clinic.phone) };

  return (
    <aside aria-label={t("summary")} className="flex flex-col bg-butter px-4 py-8 sm:px-8 sm:pt-10">
      <div aria-live="polite">
        <h2 className="ui-title text-[34px]">{t(`topics.${kind}.exam`)}</h2>
        <p className="mt-3.5 text-[17px]">
          {label}, {clinic.address}
          <br />
          {when} ({clinic.hours})
        </p>
        <dl className="mt-6 border-t border-ink">
          {[
            { term: t("priceTitle"), text: price },
            { term: t("flowTitle"), text: t(`topics.${kind}.flow`) },
            { term: t("prepareTitle"), text: t(`topics.${topic}.prepare`) },
          ].map(({ term, text }) =>
            text ? (
              <div key={term} className="border-b border-ink pt-3 pb-3.5">
                <dt className="font-semibold">{term}</dt>
                <dd className="mt-0.5">{text}</dd>
              </div>
            ) : null,
          )}
        </dl>
      </div>
      <a {...(byPhone ? phone : whatsapp)} className={buttonClass("dark", "mt-6 min-h-[54px] !text-[15px]")}>
        {byPhone ? t("call", { phone: clinic.phone }) : t("whatsapp")}
      </a>
      <a {...(byPhone ? whatsapp : phone)} className="ui-link self-center !text-[16px]">
        {byPhone ? t("orWhatsapp") : t("orCall", { phone: clinic.phone })}
      </a>
      <p className="mt-3 text-[15px]">{t("confirm")}</p>
      <p className="mt-3 text-[15px]">
        {t.rich("urgent", {
          phone: (chunks) => (
            <a href={phone.href} className="underline underline-offset-4 hover:text-berry">
              {chunks}
            </a>
          ),
        })}
      </p>
    </aside>
  );
}
