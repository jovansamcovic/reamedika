import Image from "next/image";
import { useTranslations } from "next-intl";

import { COURSES } from "@/src/5-entities/course";
import { telHref } from "@/src/6-shared/config";
import { buttonClass } from "@/src/6-shared/ui/button";

const FACTS = ["who", "levels", "certificate", "after"] as const;
const PHONE = "+381 69 445 5601";
const EMAILS = ["vera@reamedika.rs", "milica@reamedika.rs"];

export function Courses() {
  const t = useTranslations("Education");

  return (
    <>
      <section className="grid border-y border-line sm:grid-cols-2">
        <div className="relative aspect-[5/4] sm:aspect-auto sm:min-h-[480px]">
          <Image src="/photos/edukacije.webp" alt={t("imageAlt")} fill loading="eager" sizes="(min-width: 641px) 50vw, 100vw" className="object-cover object-[60%_30%]" />
        </div>
        <dl className="grid content-center gap-6 bg-stone px-4 py-10 md:px-10">
          {FACTS.map((key) => (
            <div key={key}>
              <dt className="text-[19px] font-semibold">{t(`facts.${key}.title`)}</dt>
              <dd className="mt-1 max-w-[34em] leading-normal">{t(`facts.${key}.text`)}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="kursevi" className="grid gap-x-10 gap-y-6 px-4 py-[clamp(48px,7vw,96px)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:px-6">
        <div>
          <h2 id="kursevi" className="ui-title text-[clamp(32px,4.4vw,64px)]">
            {t("coursesTitle")}
          </h2>
          <p className="mt-4 max-w-[24em] text-ash">{t("scope")}</p>
        </div>
        <div className="border-t border-ink">
          {COURSES.map((course) => (
            <details key={course.id} id={course.id} name="kursevi" className="ui-details ui-details-lg">
              <summary>{course.name}</summary>
              <div>
                <p>{course.lead}</p>
                <h3 className="mt-4 font-semibold">{t("learn")}</h3>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {course.topics.map((topic) => (
                    <li key={topic}>{topic}</li>
                  ))}
                </ul>
              </div>
            </details>
          ))}
        </div>
      </section>

      <section aria-labelledby="prijava" className="flex flex-wrap items-center justify-between gap-x-10 gap-y-5 bg-butter px-4 py-12 md:px-6">
        <h2 id="prijava" className="ui-title text-[clamp(28px,3.3vw,48px)]">
          {t("contact")}
        </h2>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a href={telHref(PHONE)} className={buttonClass()}>
            {t("call", { phone: PHONE })}
          </a>
          {EMAILS.map((email) => (
            <a key={email} href={`mailto:${email}`} className="ui-link !text-[16px]">
              {email}
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
