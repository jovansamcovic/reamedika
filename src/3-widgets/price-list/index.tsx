"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { searchPrices, type PriceGroup } from "@/src/5-entities/price";
import { ORG, telHref } from "@/src/6-shared/config";

/** Cenovnik po kategorijama, sa pretragom koja radi i bez kvačica. */
export function PriceList({ groups }: { groups: PriceGroup[] }) {
  const t = useTranslations("Cenovnik");
  const common = useTranslations("Common");
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState("");

  const searching = query.trim() !== "";
  const group = groups[active];
  const rows = searching ? searchPrices(groups, query) : (group?.items ?? []).map((item) => ({ ...item, group: "" }));

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-16 sm:px-8 lg:px-[72px]">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-6">
        <h1 className="ui-title text-[clamp(34px,4.4vw,56px)]">{t("title")}</h1>
        <div className="flex max-w-[520px] flex-[1_1_320px] flex-col gap-2">
          <label htmlFor="trazi">{t("search")}</label>
          <input
            id="trazi"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("placeholder")}
            className="h-14 w-full rounded-[4px] border border-ink bg-white px-5 text-[18px] placeholder:text-ash"
          />
        </div>
      </div>

      <div className="mt-8 grid items-start gap-x-[72px] gap-y-6 md:mt-10 md:grid-cols-[260px_minmax(0,1fr)]">
        <div role="group" aria-label={t("categories")} className="ui-scroll flex gap-1.5 max-md:-mx-4 max-md:px-4 max-md:py-1 sm:max-md:-mx-8 sm:max-md:px-8 md:flex-col">
          {groups.map((item, index) => (
            <button
              key={item.title}
              type="button"
              onClick={() => {
                setActive(index);
                setQuery("");
              }}
              aria-pressed={!searching && index === active}
              className="min-h-12 flex-none rounded-[4px] bg-mist px-4 text-left whitespace-nowrap transition-colors hover:bg-butter aria-pressed:bg-ink aria-pressed:text-white"
            >
              {item.title}
            </button>
          ))}
        </div>

        <div className="min-w-0">
          <h2 aria-live="polite" className="text-[26px] leading-tight">
            {searching ? t("results", { query: query.trim() }) : group?.title}
          </h2>
          {rows.length > 0 ? (
            <ul className="mt-2">
              {rows.map((row) => (
                <li key={`${row.group}-${row.label}`} className="flex items-baseline justify-between gap-6 border-b border-line py-3.5 text-[17px]">
                  <span>
                    {row.label}
                    {row.group && <span className="block text-[15px] text-ash">{row.group}</span>}
                  </span>
                  <span className="whitespace-nowrap tabular-nums">{common("price", { price: row.price })}</span>
                </li>
              ))}
            </ul>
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
          <p className="mt-5 text-ash">{t("note")}</p>
        </div>
      </div>
    </div>
  );
}
