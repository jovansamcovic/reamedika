"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/src/i18n/navigation";
import { SERVICE_GROUPS, type Service } from "@/src/5-entities/service";
import { ORG, oldSite, telHref } from "@/src/6-shared/config";
import { normalize } from "@/src/6-shared/lib/normalize";

/** Sve usluge po grupama, sa pretragom. Usluga bez stranice na novom sajtu vodi na stari opis. */
export function Services() {
  const t = useTranslations("Services");
  const [query, setQuery] = useState("");
  const needle = normalize(query.trim());

  const hits = SERVICE_GROUPS.flatMap((group) => group.items).filter((item) => normalize(`${item.name} ${item.note}`).includes(needle));

  return (
    <>
      <header className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6 px-4 pt-[clamp(28px,5vw,64px)] pb-8 md:px-6">
        <h1 className="ui-title text-[clamp(40px,8.4vw,120px)]">{t("title")}</h1>
        <div className="flex max-w-[460px] flex-[1_1_300px] flex-col gap-2 pb-2">
          <label htmlFor="trazi-uslugu">{t("search")}</label>
          <input
            id="trazi-uslugu"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("placeholder")}
            className="h-14 w-full rounded-[4px] border border-ink bg-white px-5 text-[18px] placeholder:text-ash"
          />
        </div>
      </header>

      {needle ? (
        <section aria-live="polite" className="min-h-[50vh] border-t border-line px-4 py-8 md:px-6">
          <h2 className="text-[22px]">{t("results", { query: query.trim() })}</h2>
          {hits.length > 0 ? (
            <ServiceList items={hits} />
          ) : (
            <p className="mt-4 text-[17px]">
              {t.rich("empty", {
                phone: () => (
                  <a href={telHref(ORG.phone)} className="whitespace-nowrap underline underline-offset-4 hover:text-berry">
                    {ORG.phone}
                  </a>
                ),
              })}
            </p>
          )}
        </section>
      ) : (
        SERVICE_GROUPS.map((group) => (
          <section
            key={group.id}
            id={group.id}
            aria-labelledby={`${group.id}-naslov`}
            className="grid gap-x-10 border-t border-line px-4 py-[clamp(32px,5vw,64px)] md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:px-6"
          >
            <div className="md:sticky md:top-6 md:self-start">
              <h2 id={`${group.id}-naslov`} className="ui-title text-[clamp(28px,3.3vw,48px)]">
                {group.title}
              </h2>
              <p className="mt-3 max-w-[22em] text-ash">{group.text}</p>
            </div>
            <ServiceList items={group.items} />
          </section>
        ))
      )}

      <p className="flex flex-wrap items-center justify-between gap-x-8 gap-y-1 bg-butter px-4 py-6 text-[17px] md:px-6">
        {t("note")}
        <Link href="/cenovnik" className="ui-link !text-[16px]">
          {t("prices")}
        </Link>
      </p>
    </>
  );
}

const ROW = "group flex h-full min-h-[68px] flex-col justify-center border-b border-line py-3 no-underline";

function ServiceList({ items }: { items: Service[] }) {
  const t = useTranslations("Services");

  return (
    <ul className="mt-5 grid gap-x-10 sm:grid-cols-2 md:mt-0">
      {items.map((item) => {
        const text = (
          <>
            <span className="text-[19px] leading-tight font-medium underline-offset-4 group-hover:text-berry group-hover:underline">{item.name}</span>
            <span className="mt-0.5 text-[15px] text-ash">{item.note}</span>
          </>
        );
        return (
          <li key={item.slug}>
            {item.procedure ? (
              <Link href={`/procedure/${item.procedure}`} className={ROW}>
                {text}
              </Link>
            ) : (
              <a href={oldSite(`/usluge/${item.slug}/`)} target="_blank" rel="noopener" className={ROW}>
                {text}
                <span className="sr-only">, {t("opensOld")}</span>
              </a>
            )}
          </li>
        );
      })}
    </ul>
  );
}
