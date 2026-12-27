"use client";

import { useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";

import { clinicLabel, type Clinic } from "@/src/5-entities/clinic";
import { Icon } from "@/src/6-shared/ui/icon";

import { TOPICS, topicFromQuery, type Topic } from "./model/options";
import { useBooking } from "./model/use-booking";
import { Segments, Step, Tile, Tiles } from "./ui/choices";
import { Summary, type ExamPrices } from "./ui/summary";

type Props = { clinics: Clinic[]; prices: ExamPrices };

/** Zakazivanje u tri izbora: šta, gde, kada. Sajt ništa ne čuva; poruku ili poziv šalje posetilac. */
export function Booking({ clinics, prices, topic: initialTopic = "face" }: Props & { topic?: Topic }) {
  const t = useTranslations("Booking");
  const booking = useBooking(clinics, initialTopic);

  return (
    <div className="grid border-t border-line lg:grid-cols-[minmax(0,1fr)_440px]">
      <div className="flex flex-col gap-8 px-4 pt-7 pb-10 sm:gap-10 md:px-10 md:pt-10 md:pb-16">
        <h1 className="ui-title text-[clamp(38px,5.6vw,82px)] !leading-[0.9] !font-[560] !tracking-[-0.05em] text-berry">{t("title")}</h1>

        <Step title={t("what")}>
          <Tiles label={t("what")}>
            {TOPICS.map(({ id, icon }) => (
              <Tile
                key={id}
                title={t(`topics.${id}.title`)}
                selected={id === booking.topic}
                onPick={() => booking.pickTopic(id)}
                icon={<Icon name={icon} size={40} strokeWidth={1.6} className="mb-2 max-sm:h-8 max-sm:w-8 sm:mb-5" />}
              >
                <span>{t(`topics.${id}.text`)}</span>
              </Tile>
            ))}
          </Tiles>
        </Step>

        <Step title={t("where")}>
          <Tiles label={t("where")}>
            {clinics.map((clinic, index) => (
              <Tile key={clinic.name} title={clinicLabel(clinic)} selected={index === booking.clinicIndex} onPick={() => booking.pickClinic(index)}>
                <span>{clinic.address}</span>
                <span className="mt-auto pt-2.5">{booking.topic === "surgery" ? t(`surgery.${clinic.surgery}`) : clinic.hours}</span>
              </Tile>
            ))}
          </Tiles>
        </Step>

        <Step title={t("when")}>
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <Segments label={t("day")} items={booking.days} selected={booking.day} text={(id) => t(`days.${id}`)} onPick={booking.pickDay} />
            <Segments label={t("part")} items={booking.parts} selected={booking.part} text={(id) => t(`parts.${id}`)} onPick={booking.pickPart} />
          </div>
        </Step>
      </div>
      <Summary topic={booking.topic} clinic={booking.clinic} day={booking.day} part={booking.part} prices={prices} />
    </div>
  );
}

/** Isto, sa temom iz adrese (?za=hirurgija). Mora u Suspense, da ostatak strane ostane statičan. */
export function BookingFromUrl(props: Props) {
  return <Booking {...props} topic={topicFromQuery(useSearchParams().get("za"))} />;
}
