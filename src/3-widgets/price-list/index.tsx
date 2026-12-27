"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/src/i18n/navigation";
import { lowestPrice, searchPrices, type PriceGroup } from "@/src/5-entities/price";
import { ORG, telHref } from "@/src/6-shared/config";

const COLORS = ["bg-stone", "bg-butter", "bg-blush", "bg-mist"];

/** Uz grupu stoji link: „Sve o botoksu“ ili zakazivanje. */
export type PriceGroupLink = { href: string; label: string };

type Props = { groups: PriceGroup[]; links: Record<string, PriceGroupLink> };

/** Cenovnik kao sadržaj časopisa: velika imena grupa, cene se otvaraju na klik. Pretraga radi i bez kvačica. */
export function PriceList({ groups, links }: Props) {
  const t = useTranslations("Cenovnik");
  const common = useTranslations("Common");
  const [open, setOpen] = useState<string | null>(groups[1]?.title ?? null);
  const [query, setQuery] = useState("");

  const searching = query.trim() !== "";
  const found = searchPrices(groups, query);

  const toggle = (title: string) => {
    setOpen(open === title && !searching ? null : title);
    setQuery("");
  };

  return (
    <div className="pb-10 md:pb-[60px]">
      <div className="flex flex-wrap items-end justify-between gap-x-[60px] gap-y-6 px-4 pt-[30px] pb-[26px] md:px-10 md:pt-11 md:pb-10">
        <h1 className="ui-title text-[clamp(46px,9.6vw,140px)] !leading-[0.82] !font-[560] !tracking-[-0.055em] text-berry">{t("title")}</h1>
        <div className="flex flex-[1_1_100%] flex-col gap-2 md:flex-[0_1_400px]">
          <label htmlFor="trazi">{t("search")}</label>
          <input
            id="trazi"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={t("placeholder")}
            className="h-[54px] w-full rounded-none border border-ink bg-white px-4 text-[17px] placeholder:text-ash"
          />
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {searching && t("found", { count: found.length })}
      </p>

      {found.length > 0 ? (
        <div className="border-b border-ink">
          {found.map((group) => {
            const expanded = searching || group.title === open;
            const color = COLORS[groups.findIndex(({ title }) => title === group.title) % COLORS.length];
            const price = lowestPrice(group.items);
            const link = links[group.title];
            const id = `cene-${groups.findIndex(({ title }) => title === group.title)}`;
            return (
              <section key={group.title} className={`border-t border-ink transition-colors ${expanded ? color : "bg-white"}`}>
                <h2 className="ui-title !leading-none !tracking-[-0.045em]">
                  <button
                    type="button"
                    onClick={() => toggle(group.title)}
                    aria-expanded={expanded}
                    aria-controls={id}
                    className="flex w-full items-baseline justify-between gap-4 px-4 py-3.5 text-left text-[clamp(28px,4.7vw,68px)] leading-none uppercase transition-colors hover:text-berry focus-visible:-outline-offset-3 md:px-10 md:pt-3"
                  >
                    {group.title}
                    {price && (
                      <span className="text-[15px] font-normal tracking-normal whitespace-nowrap normal-case tabular-nums [font-stretch:100%] md:text-[17px]">
                        {t("from", { price })}
                      </span>
                    )}
                  </button>
                </h2>
                <div id={id} hidden={!expanded} className="rise px-4 pb-[30px] md:px-10 md:pt-3.5 md:pb-11">
                  <div className="grid gap-x-10 gap-y-4 md:grid-cols-[30%_minmax(0,1fr)]">
                    <div className="text-[18px] leading-[1.4]">
                      {group.note && <p>{group.note}</p>}
                      {link && (
                        <Link href={link.href} className="ui-link !text-[16px]">
                          {link.label}
                        </Link>
                      )}
                    </div>
                    <ul className="border-t border-ink">
                      {group.items.map((item) => (
                        <li key={item.label} className="flex items-baseline justify-between gap-5 border-b border-ink/35 py-[13px] text-[17px] leading-[1.3] md:text-[19px]">
                          <span>{item.label}</span>
                          <span className="whitespace-nowrap tabular-nums">{common("price", { price: item.price })}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            );
          })}
        </div>
      ) : (
        <p className="px-4 text-[18px] md:px-10">
          {t.rich("empty", {
            phone: () => (
              <a href={telHref(ORG.phone)} className="whitespace-nowrap underline underline-offset-4 hover:text-berry">
                {ORG.phone}
              </a>
            ),
          })}
        </p>
      )}
      <p className="px-4 pt-5 md:px-10">{t("note")}</p>
    </div>
  );
}
